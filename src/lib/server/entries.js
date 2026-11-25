import { ObjectId } from 'mongodb';
import { getDb } from './db.js';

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
	const type = input.type;
	const age = Number(input.age);
	const weightKg = Number(input.weightKg);
	const heightCm = Number(input.heightCm);
	const gender = input.gender;

	if (type !== 'bmi' && type !== 'calorie') {
		return { ok: false, error: 'Invalid calculation type.' };
	}
	if (!Number.isFinite(age) || age < 1 || age > 120) {
		return { ok: false, error: 'Age must be between 1 and 120.' };
	}
	if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 400) {
		return { ok: false, error: 'Weight must be between 20 kg and 400 kg.' };
	}
	if (!Number.isFinite(heightCm) || heightCm < 50 || heightCm > 260) {
		return { ok: false, error: 'Height must be between 50 cm and 260 cm.' };
	}
	if (gender !== 'male' && gender !== 'female') {
		return { ok: false, error: 'Please select a valid gender.' };
	}

	const now = new Date().toISOString();

	if (type === 'bmi') {
		const heightM = heightCm / 100;
		const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));
		const category = getBmiCategory(bmi);

		return {
			ok: true,
			doc: {
				type: 'bmi',
				age,
				weightKg,
				heightCm,
				gender,
				result: { bmi, category },
				createdAt: now,
				updatedAt: now
			}
		};
	}

	const activityLevel = input.activityLevel || 'moderate';
	const activityFactors = {
		sedentary: 1.2,
		light: 1.375,
		moderate: 1.55,
		active: 1.725,
		very_active: 1.9
	};
	const factor = activityFactors[activityLevel];
	if (!factor) {
		return { ok: false, error: 'Please select a valid activity level.' };
	}

	// Mifflin-St Jeor formula
	const sexOffset = gender === 'male' ? 5 : -161;
	const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + sexOffset;
	const calories = Math.round(bmr * factor);
	const proteinGrams = Math.round((calories * 0.3) / 4);
	const fatGrams = Math.round((calories * 0.3) / 9);
	const carbsGrams = Math.round((calories * 0.4) / 4);

	return {
		ok: true,
		doc: {
			type: 'calorie',
			age,
			weightKg,
			heightCm,
			gender,
			activityLevel,
			result: {
				calories,
				proteinGrams,
				fatGrams,
				carbsGrams
			},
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

export async function listCalculations(typeFilter = 'all') {
	const db = await getDb();
	const query = typeFilter === 'bmi' || typeFilter === 'calorie' ? { type: typeFilter } : {};
	const docs = await db.collection(COLLECTION_NAME).find(query).sort({ createdAt: -1 }).toArray();
	return docs.map((doc) => ({
		...doc,
		_id: doc._id.toString()
	}));
}

export async function createCalculation(input) {
	const built = buildCalculationDocument(input);
	if (!built.ok) {
		return built;
	}
	const db = await getDb();
	const insertResult = await db.collection(COLLECTION_NAME).insertOne(built.doc);
	return {
		ok: true,
		entry: {
			...built.doc,
			_id: insertResult.insertedId.toString()
		}
	};
}

export async function deleteCalculationById(id) {
	if (!ObjectId.isValid(id)) {
		return { ok: false, error: 'Invalid entry ID.' };
	}
	const db = await getDb();
	const res = await db.collection(COLLECTION_NAME).deleteOne({ _id: new ObjectId(id) });
	return { ok: res.deletedCount === 1 };
}