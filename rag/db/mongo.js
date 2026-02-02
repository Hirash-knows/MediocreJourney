import { MongoClient } from 'mongodb';

let client;
let db;

export async function connectMongo(uri, dbName) {
  client = new MongoClient(uri);
  await client.connect();

  db = client.db(dbName);
  console.log('RAG MongoDB connected');
}

export function getImagesCollection() {
  if (!db) {
    throw new Error('MongoDB not initialized');
  }
  return db.collection('images.files');
}

