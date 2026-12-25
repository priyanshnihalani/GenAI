import 'dotenv/config';
import { ChatGroq } from '@langchain/groq';
import { marketingSupportTool, learningSupportTool } from './tool.js';
const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY!,
    model: process.env.GROQ_MODEL!,
    temperature: 0.2,
    maxTokens: 1500,
    streaming: true
})


export default model;