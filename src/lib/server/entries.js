import { ObjectId } from 'mongodb';
import { getDb } from './db.js';
import { calculateBmi, calculateCalories } from '../calculations.js';
import { normalizeCalculationInput } from '../calculation-input.js';

const COLLECTION_NAME = 'calculations';

/**
 * @typedef {'bmi' | 'calorie'} CalculationType
 * @typedef {'male' | 'female'} Gender
 * @typedef {'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'} ActivityLevel
 */

/**
 * Normalizes and validates a stored calculation entry before inserting into MongoDB.
 * @param {object} input
 * @returns {{ ok: boolean, error?: string, doc?: object }}
 */
export function buildCalculationDocument(input) {
	input = normalizeCalculationInput(input);
	if (!input) return { ok: false, error: 'Invalid form input.' };
	const type = input.type;
	if (type !== 'bmi' && type !== 'calorie') {
		return { ok: false, error: 'Invalid calculation type.' };
	}
	const calculated = type === 'bmi' ? calculateBmi(input) : calculateCalories(input);
	if (!calculated.ok) return calculated;
	const { age, weightKg, heightCm, gender } = calculated.values;
	if (input.label !== undefined && typeof input.label !== 'string') {
		return { ok: false, error: 'Enter a valid calculation label.' };
	}
	const label = input.label?.trim() ?? '';

	const now = new Date().toISOString();

	if (type === 'bmi') {
		return {
			ok: true,
			doc: {
				type: 'bmi',
				age,
				weightKg,
				heightCm,
				gender,
				label,
				result: calculated.result,
				createdAt: now,
				updatedAt: now
			}
		};
	}

	const activityLevel = calculated.values.activityLevel;

	return {
		ok: true,
		doc: {
			type: 'calorie',
			age,
			weightKg,
			heightCm,
			gender,
			label,
			activityLevel,
			result: calculated.result,
			createdAt: now,
			updatedAt: now
		}
	};
}

/**
 * @param {number} bmi
 * @returns {'Underweight' | 'Normal' | 'Overweight' | 'Obesity'}
 */
export function getBmiCategory(bmi) {
	if (bmi < 18.5) return 'Underweight';
	if (bmi < 25) return 'Normal';
	if (bmi < 30) return 'Overweight';
	return 'Obesity';
}

export async function listCalculations(ownerKey, typeFilter = 'all') {
	const db = await getDb();
	const query = { ownerKey, ...(typeFilter === 'bmi' || typeFilter === 'calorie' ? { type: typeFilter } : {}) };
	const docs = await db.collection(COLLECTION_NAME).find(query).sort({ createdAt: -1 }).toArray();
	return docs.map(({ ownerKey: _ownerKey, ...doc }) => ({ ...doc, _id: doc._id.toString() }));
}

export async function createCalculation(input, ownerKey) {
	const built = buildCalculationDocument(input);
	if (!built.ok) {
		return built;
	}
	const db = await getDb();
	const insertResult = await db.collection(COLLECTION_NAME).insertOne({ ...built.doc, ownerKey });
	return {
		ok: true,
		entry: {
			...built.doc,
			_id: insertResult.insertedId.toString()
		}
	};
}

export async function getCalculationById(id, ownerKey) {
	if (!ObjectId.isValid(id)) return null;
	const db = await getDb();
	const doc = await db.collection(COLLECTION_NAME).findOne({ _id: new ObjectId(id), ownerKey });
	if (!doc) return null;
	const { ownerKey: _ownerKey, ...entry } = doc;
	return { ...entry, _id: doc._id.toString() };
}

export async function updateCalculationById(id, input, ownerKey) {
	if (!ObjectId.isValid(id)) return { ok: false, error: 'Invalid entry ID.' };
	const db = await getDb();
	const collection = db.collection(COLLECTION_NAME);
	const objectId = new ObjectId(id);
	const current = await collection.findOne({ _id: objectId, ownerKey });
	if (!current) return { ok: false, error: 'This calculation no longer exists.' };

	const built = buildCalculationDocument({ label: current.label ?? '', ...input, type: current.type });
	if (!built.ok) return built;
	const updatedAt = new Date().toISOString();
	const doc = { ...built.doc, ownerKey, _id: objectId, createdAt: current.createdAt, updatedAt };
	const write = await collection.replaceOne({ _id: objectId, ownerKey }, doc);
	if (write.matchedCount !== 1) return { ok: false, error: 'This calculation no longer exists.' };
	const { ownerKey: _ownerKey, ...entry } = doc;
	return { ok: true, entry: { ...entry, _id: id } };
}

export async function deleteCalculationById(id, ownerKey) {
	if (!ObjectId.isValid(id)) {
		return { ok: false, error: 'Invalid entry ID.' };
	}
	const db = await getDb();
	const res = await db.collection(COLLECTION_NAME).deleteOne({ _id: new ObjectId(id), ownerKey });
	return { ok: res.deletedCount === 1 };
}

export async function deleteCalculationsByOwner(ownerKey) {
	if (!ownerKey) throw new Error('Missing history owner.');
	const db = await getDb();
	const cutoff = new Date().toISOString();
	const result = await db.collection(COLLECTION_NAME).deleteMany({
		ownerKey,
		createdAt: { $lte: cutoff }
	});
	return result.deletedCount;
}
