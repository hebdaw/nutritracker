/** @typedef {'male' | 'female'} Gender */

export const ACTIVITY_LEVELS = [
	{ value: 'sedentary', label: 'Sedentary — little or no exercise', factor: 1.2 },
	{ value: 'light', label: 'Light — exercise 1–3 days/week', factor: 1.375 },
	{ value: 'moderate', label: 'Moderate — exercise 3–5 days/week', factor: 1.55 },
	{ value: 'active', label: 'Active — exercise 6–7 days/week', factor: 1.725 },
	{ value: 'very_active', label: 'Very active — hard exercise or physical job', factor: 1.9 }
];

export function validateMeasurements(input, includeActivity = false) {
	const age = Number(input.age);
	const unitSystem = input.unitSystem ?? 'metric';
	if (unitSystem !== 'metric' && unitSystem !== 'imperial') return { ok: false, error: 'Please select metric or imperial units.' };
	const weightKg = unitSystem === 'imperial' ? Number(input.weightLb) / 2.2046226218 : Number(input.weightKg);
	const heightCm = unitSystem === 'imperial' ? (Number(input.heightFt) * 12 + Number(input.heightIn)) * 2.54 : Number(input.heightCm);
	if (!Number.isFinite(age) || age < 1 || age > 120) return { ok: false, error: 'Age must be between 1 and 120.' };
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
	const { age, weightKg, heightCm, gender } = validation.values;
	const activity = ACTIVITY_LEVELS.find(({ value }) => value === input.activityLevel);
	const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (gender === 'male' ? 5 : -161);
	const calories = Math.round(bmr * activity.factor);
	return {
		ok: true,
		values: { ...validation.values, activityLevel: input.activityLevel },
		result: { calories, proteinGrams: Math.round(calories * 0.3 / 4), fatGrams: Math.round(calories * 0.3 / 9), carbsGrams: Math.round(calories * 0.4 / 4) }
	};
}
