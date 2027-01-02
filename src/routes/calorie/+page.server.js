import { fail } from '@sveltejs/kit';
import { buildCalculationDocument, createCalculation } from '#lib/server/entries.js';
import { getOwnerKey } from '#lib/server/owner.js';

export const actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const input = Object.fromEntries(formData);
		if (input.intent === 'preview') {
			const result = buildCalculationDocument({ ...input, type: 'calorie' });
			if (!result.ok) return fail(400, { error: result.error, values: input });
			return { success: true, preview: true, entry: result.doc, values: input };
		}
		const ownerKey = getOwnerKey(cookies);
		try {
			const result = await createCalculation({ ...input, type: 'calorie' }, ownerKey);
			if (!result.ok) return fail(400, { error: result.error, values: input });
			return { success: true, entry: result.entry, values: input };
		} catch (error) {
			console.error('Unable to save calorie calculation:', error);
			return fail(503, { error: 'We could not save your result. Check the database connection and try again.', values: input });
		}
	}
};
