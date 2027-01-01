const INPUT_FIELDS = new Set([
	'type', 'age', 'gender', 'unitSystem', 'weightKg', 'heightCm', 'weightLb', 'heightFt', 'heightIn',
	'activityLevel', 'macroPreset', 'proteinPercent', 'fatPercent', 'carbsPercent', 'label'
]);

/**
 * Copies only known scalar form fields. MongoDB operators and nested values
 * must never flow from request data into calculations or query documents.
 * @param {unknown} input
 * @returns {Record<string, string | number> | null}
 */
export function normalizeCalculationInput(input) {
	if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
	const prototype = Object.getPrototypeOf(input);
	if (prototype !== Object.prototype && prototype !== null) return null;
	const normalized = Object.create(null);
	for (const [key, value] of Object.entries(input)) {
		if (!INPUT_FIELDS.has(key)) continue;
		if (typeof value !== 'string' && typeof value !== 'number') return null;
		if (typeof value === 'number' && !Number.isFinite(value)) return null;
		if (typeof value === 'string' && value.length > 64) return null;
		normalized[key] = value;
	}
	return normalized;
}
