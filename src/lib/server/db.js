import { MongoClient } from 'mongodb';
import { env } from '$env/dynamic/private';

let clientPromise;

function createClientPromise() {
	const uri = env.MONGODB_URI;
	if (!uri) {
		throw new Error('Missing MONGODB_URI environment variable.');
	}
	const client = new MongoClient(uri);
	return client.connect();
}

export async function getDb() {
	if (!clientPromise) {
		clientPromise = createClientPromise();
	}
	const client = await clientPromise;
	const dbName = env.MONGODB_DB_NAME || 'nutritracker';
	return client.db(dbName);
}