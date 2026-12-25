import { Document } from "@langchain/core/documents";
import fs from 'fs'
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone"
import { PineconeStore } from "@langchain/pinecone"
import 'dotenv/config'

const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-2",
    apiKey: process.env.GOOGLE_API_KEY!,
});

const pinecone = new PineconeClient({
    apiKey: process.env.PINECONE_API_KEY!,
});

const pineconeIndex = pinecone.index(process.env.PINECONE_INDEX_NAME!)

export const marketingStore = new PineconeStore(embeddings, {
    pineconeIndex: pineconeIndex,
    namespace: 'marketing',
});

export const learningStore = new PineconeStore(embeddings, {
    pineconeIndex: pineconeIndex,
    namespace: 'learning',
});

export const indexDocument = async (filePath1: string, filePath2: string) => {
    const marketingText = fs.readFileSync(filePath1, 'utf-8');
    const docs1 = [new Document({ pageContent: marketingText, metadata: { source: filePath1 } })];
    const learningText = fs.readFileSync(filePath2, 'utf-8');
    const docs2 = [new Document({ pageContent: learningText,  metadata: { source: filePath2 } })];

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 200,
        chunkOverlap: 50
    })

    // Use splitDocuments which automatically retains the metadata for each chunk
    const marketingdocuments = await splitter.splitDocuments(docs1);
    const learningdocuments = await splitter.splitDocuments(docs2);

    if (marketingdocuments.length === 0 || learningdocuments.length === 0) {
        throw new Error("No documents found to upload.");
    }
    const marketingResult = await marketingStore.addDocuments(marketingdocuments);
    const learningResult = await learningStore.addDocuments(learningdocuments);

    console.log("All documents uploaded successfully");

}

// indexDocument('./docs/marketing.md', './docs/learning.md');