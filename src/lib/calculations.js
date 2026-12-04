/** @typedef {'male' | 'female'} Gender */

export const ACTIVITY_LEVELS = [
	{ value: 'sedentary', label: 'Sedentary — little or no exercise', factor: 1.2 },
	{ value: 'light', label: 'Light — exercise 1–3 days/week', factor: 1.375 },
	{ value: 'moderate', label: 'Moderate — exercise 3–5 days/week', factor: 1.55 },
	{ value: 'active', label: 'Active — exercise 6–7 days/week', factor: 1.725 },
	{ value: 'very_active', label: 'Very active — hard exercise or physical job', factor: 1.9 }
];

export const MACRO_PRESETS = [
	{ value: 'balanced', label: 'Balanced starting point', protein: 15, fat: 30, carbs: 55, guidance: 'A broad illustrative split informed by public-health ranges; individual needs and food choices still matter.' },
	{ value: 'higher_protein', label: 'Higher protein (illustrative)', protein: 35, fat: 30, carbs: 35, guidance: 'A preference-based example, not a protein prescription. People with kidney disease should get individualized advice.' },
	{ value: 'lower_carb', label: 'Lower carbohydrate (illustrative)', protein: 30, fat: 45, carbs: 25, guidance: 'A broad lower-carb example. “Low carb” has no single definition, and this is not a treatment plan.' },
	{ value: 'keto', label: 'Keto-inspired (illustrative)', protein: 25, fat: 70, carbs: 5, guidance: 'Very low carbohydrate pattern. This rough ratio does not establish ketosis or replace clinical guidance.' },
	{ value: 'mediterranean', label: 'Mediterranean-inspired (illustrative)', protein: 20, fat: 35, carbs: 45, guidance: 'A food pattern emphasizing plant foods and unsaturated fats; it does not require a fixed macro ratio.' },
	{ value: 'paleo', label: 'Paleo-inspired (illustrative)', protein: 30, fat: 35, carbs: 35, guidance: 'Paleo focuses on food choices and has no standard macro split; these percentages are only an editable example.' },
	{ value: 'custom', label: 'Custom percentages', guidance: 'Set percentages that add up to 100. The tool checks arithmetic, not whether a split suits your health needs.' }
];

function getMacroDistribution(input) {
	const selected = MACRO_PRESETS.find(({ value }) => value === (input.macroPreset || 'balanced'));
	if (!selected) return { ok: false, error: 'Please select a valid macro approach.' };
	if (selected.value !== 'custom') return { ok: true, macros: { preset: selected.value, proteinPercent: selected.protein, fatPercent: selected.fat, carbsPercent: selected.carbs } };
	const proteinPercent = Number(input.proteinPercent);
	const fatPercent = Number(input.fatPercent);
	const carbsPercent = Number(input.carbsPercent);
	if (![proteinPercent, fatPercent, carbsPercent].every((value) => Number.isInteger(value) && value >= 5 && value <= 100)) return { ok: false, error: 'Each custom macro percentage must be a whole number from 5 to 100.' };
	if (proteinPercent + fatPercent + carbsPercent !== 100) return { ok: false, error: 'Custom macro percentages must add up to 100%.' };
	return { ok: true, macros: { preset: selected.value, proteinPercent, fatPercent, carbsPercent } };
}

export function validateMeasurements(input, includeActivity = false) {
	const age = Number(input.age);
	const unitSystem = input.unitSystem ?? 'metric';
	if (unitSystem !== 'metric' && unitSystem !== 'imperial') return { ok: false, error: 'Please select metric or imperial units.' };
	const weightKg = unitSystem === 'imperial' ? Number(input.weightLb) / 2.2046226218 : Number(input.weightKg);
	const heightCm = unitSystem === 'imperial' ? (Number(input.heightFt) * 12 + Number(input.heightIn)) * 2.54 : Number(input.heightCm);
	if (!Number.isFinite(age) || age < 18 || age > 120) return { ok: false, error: 'Age must be between 18 and 120 for adult estimates.' };
	if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 400) return { ok: false, error: 'Weight must be between 20 and 400 kg (about 44 to 882 lb).' };
	if (!Number.isFinite(heightCm) || heightCm < 50 || heightCm > 260) return { ok: false, error: 'Height must be between 50 and 260 cm (about 1 ft 8 in to 8 ft 6 in).' };
	if (input.gender !== 'male' && input.gender !== 'female') return { ok: false, error: 'Please select a valid gender.' };
	if (includeActivity && !ACTIVITY_LEVELS.some(({ value }) => value === input.activityLevel)) return { ok: false, error: 'Please select a valid activity level.' };
	return { ok: true, values: { age, weightKg, heightCm, gender: input.gender } };
}

export function getBmiCategory(bmi) {
	if (bmi < 18.5) return 'Underweight';
	if (bmi < 25) return 'Normal';
	if (bmi < 30) return 'Overweight';
	return 'Obesity';
}

export function calculateBmi(input) {
	const validation = validateMeasurements(input);
	if (!validation.ok) return validation;
	const { age, weightKg, heightCm, gender } = validation.values;
	const bmi = Number((weightKg / ((heightCm / 100) ** 2)).toFixed(1));
	return { ok: true, values: { age, weightKg, heightCm, gender }, result: { bmi, category: getBmiCategory(bmi) } };
}

export function calculateCalories(input) {
	const validation = validateMeasurements(input, true);
	if (!validation.ok) return validation;
	const distribution = getMacroDistribution(input);
	if (!distribution.ok) return distribution;
	const { age, weightKg, heightCm, gender } = validation.values;
	const activity = ACTIVITY_LEVELS.find(({ value }) => value === input.activityLevel);
	const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (gender === 'male' ? 5 : -161);
	const calories = Math.round(bmr * activity.factor);
	return {
		ok: true,
		values: { ...validation.values, activityLevel: input.activityLevel, macroPreset: distribution.macros.preset },
		result: {
			calories,
			proteinGrams: Math.round(calories * distribution.macros.proteinPercent / 100 / 4),
			fatGrams: Math.round(calories * distribution.macros.fatPercent / 100 / 9),
			carbsGrams: Math.round(calories * distribution.macros.carbsPercent / 100 / 4),
			macros: distribution.macros
		}
	};
}
