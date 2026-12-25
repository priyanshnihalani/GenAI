import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone"
import { PineconeStore } from "@langchain/pinecone"
import {config} from 'dotenv'
config()
const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-2",
    apiKey: process.env.GOOGLE_API_KEY,
});

const pinecone = new PineconeClient({
    apiKey: process.env.PINECONE_API_KEY,
});

const pineconeIndex = pinecone.index(process.env.PINECONE_INDEX_NAME)

export const vectorStore = await PineconeStore.fromExistingIndex(embeddings, {
    pineconeIndex,
    maxConcurrency: 5
})

export async function indexDocument(filePath) {
    const loader = new PDFLoader(filePath, { splitPages: false });
    const docs = await loader.load()

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 200,
        chunkOverlap: 0
    })

    // Use splitDocuments which automatically retains the metadata for each chunk
    const documents = await splitter.splitDocuments(docs);

    console.log("Number of documents to upload:", documents.length);
    if (documents.length === 0) {
        throw new Error("No documents found to upload.");
    }
    const result = await vectorStore.addDocuments(documents);

    console.log("All documents uploaded successfully");
    return result;
}