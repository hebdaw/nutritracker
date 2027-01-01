import { fail } from '@sveltejs/kit';
import { deleteCalculationById, deleteCalculationsByOwner, listCalculations } from '#lib/server/entries.js';
import { getOwnerKey } from '#lib/server/owner.js';

export async function load({ cookies }) {
	try {
		return { entries: await listCalculations(getOwnerKey(cookies)), databaseAvailable: true };
	} catch (error) {
		console.error('Unable to load calculation history:', error);
		return { entries: [], databaseAvailable: false };
	}
}

export const actions = {
	deleteAll: async ({ request, cookies }) => {
		const data = await request.formData();
		if (data.get('confirm') !== 'yes') return fail(400, { error: 'Confirm before clearing your history.' });
		try {
			await deleteCalculationsByOwner(getOwnerKey(cookies));
			return { cleared: true };
		} catch (error) {
			console.error('Unable to clear calculation history:', error);
			return fail(503, { error: 'We could not clear your history. Please try again.' });
		}
	},
	delete: async ({ request, cookies }) => {
		const data = await request.formData();
		try {
			const result = await deleteCalculationById(String(data.get('id') ?? ''), getOwnerKey(cookies));
			if (!result.ok) return fail(400, { error: result.error || 'This entry could not be removed.' });
			return { deleted: true };
		} catch (error) {
			console.error('Unable to delete calculation:', error);
			return fail(503, { error: 'We could not remove this entry. Please try again.' });
		}
	}
};
