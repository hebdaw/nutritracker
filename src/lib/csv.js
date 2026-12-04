const HISTORY_HEADERS = [
	'Type',
	'Date',
	'Age (years)',
	'Height (cm)',
	'Weight (kg)',
	'Gender',
	'Activity level',
	'BMI',
	'BMI category',
	'Calories (kcal)',
	'Protein (g)',
	'Fat (g)',
	'Carbohydrates (g)',
	'Macro approach',
	'Protein (%)',
	'Fat (%)',
	'Carbohydrates (%)'
];

function csvCell(value) {
	const text = String(value ?? '');
	const safeText = typeof value === 'string' && /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
	return `"${safeText.replaceAll('"', '""')}"`;
}

/** Build an Excel-friendly CSV string from saved BMI and calorie calculations. */
export function buildHistoryCsv(entries) {
	const rows = entries.map((entry) => [
		entry.type,
		entry.createdAt,
		entry.age,
		entry.heightCm,
		entry.weightKg,
		entry.gender,
		entry.activityLevel,
		entry.result.bmi,
		entry.result.category,
		entry.result.calories,
		entry.result.proteinGrams,
		entry.result.fatGrams,
		entry.result.carbsGrams,
		entry.result.macros?.preset,
		entry.result.macros?.proteinPercent,
		entry.result.macros?.fatPercent,
		entry.result.macros?.carbsPercent
	]);
	const csv = [HISTORY_HEADERS, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
	return `\uFEFF${csv}`;
}
