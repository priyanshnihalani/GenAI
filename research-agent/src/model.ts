import 'dotenv/config';
import { ChatGroq } from '@langchain/groq';

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY!,
    model: process.env.GROQ_MODEL!,
    temperature: 0.2,
    maxTokens: 1500,
});

export default model;