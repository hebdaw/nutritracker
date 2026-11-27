import { fail } from '@sveltejs/kit';
import { createCalculation } from '#lib/server/entries.js';

export const actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const input = Object.fromEntries(formData);
		try {
			const result = await createCalculation({ ...input, type: 'calorie' });
			if (!result.ok) return fail(400, { error: result.error, values: input });
			return { success: true, entry: result.entry };
		} catch (error) {
			console.error('Unable to save calorie calculation:', error);
			return fail(503, { error: 'We could not save your result. Check the database connection and try again.', values: input });
		}
	}
};
