// db.ts
import { MongoClient } from "mongodb";

export const client = new MongoClient(process.env.MONGODB_URI!);

await client.connect();

export const db = client.db("factos");

console.log("✅ Connected to MongoDB");
