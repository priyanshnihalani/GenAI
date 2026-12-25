// src/clear-pinecone.ts

import { Pinecone } from '@pinecone-database/pinecone';
import 'dotenv/config';

async function clearPinecone() {
    console.log("🧹 Clearing all vectors from Pinecone...");

    const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY! });
    const index = pc.index(process.env.PINECONE_INDEX_NAME!);

    // Delete all vectors from marketing namespace
    try {
        await index.namespace('marketing').deleteAll();
        console.log("✅ Cleared 'marketing' namespace.");
    } catch (e) {
        console.log("Namespace 'marketing' was already empty.");
    }

    // Delete all vectors from learning namespace
    try {
        await index.namespace('learning').deleteAll();
        console.log("✅ Cleared 'learning' namespace.");
    } catch (e) {
        console.log("Namespace 'learning' was already empty.");
    }

    console.log("🎉 Pinecone Index cleared successfully!");
}

// clearPinecone();