import { MongoClient, GridFSBucket } from 'mongodb';

let client;
let bucket;

export async function connectMongo(uri, dbName) {
  client = new MongoClient(uri);
  await client.connect();
  console.log('MongoDB connected');
  
  const db = client.db(dbName);
  bucket = new GridFSBucket(db, { bucketName: 'images' });

}

export function getBucket() {
  if (!bucket) {
    throw new Error('MongoDB not initialized');
  }
  return bucket;
}

