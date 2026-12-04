import { error, fail } from '@sveltejs/kit';
import { getCalculationById, updateCalculationById } from '#lib/server/entries.js';
import { getOwnerKey } from '#lib/server/owner.js';

export async function load({ params, cookies }) {
	const entry = await getCalculationById(params.id, getOwnerKey(cookies));
	if (!entry) error(404, 'Calculation not found.');
	return { entry };
}

export const actions = {
	default: async ({ request, params, cookies }) => {
		const values = Object.fromEntries(await request.formData());
		try {
			const result = await updateCalculationById(params.id, values, getOwnerKey(cookies));
			if (!result.ok) return fail(400, { error: result.error, values });
			return { success: true, entry: result.entry };
		} catch (cause) {
			console.error('Unable to update calculation:', cause);
			return fail(503, { error: 'We could not update this calculation. Please try again.', values });
		}
	}
};
