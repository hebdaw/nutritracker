import { MongoClient } from 'mongodb';
import { MONGODB_DB_NAME, MONGODB_URI } from '$app/env/private';

let client;

export function getDb() {
	if (!MONGODB_URI) {
		throw new Error('Missing MONGODB_URI environment variable.');
	}
	if (!client) {
		// The first database operation connects without a separate startup ping.
		client = new MongoClient(MONGODB_URI);
		client.once('topologyClosed', () => {
			// Retry with a fresh client if the driver's initial connection failed.
			client = undefined;
		});
	}
	return client.db(MONGODB_DB_NAME || 'nutritracker');
}
