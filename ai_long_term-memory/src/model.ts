import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import 'dotenv/config'
import { saveMemoryTool, getMemoryTool } from "./tool.js";

const model = new ChatGoogleGenerativeAI({
    model: 'gemini-3.7-flash',
    apiKey: process.env.GEMINI_API_KEY!,
    temperature: 0,
}).bindTools([saveMemoryTool, getMemoryTool]);

export default model;