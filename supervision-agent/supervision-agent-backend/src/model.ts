import { ChatGroq } from "@langchain/groq";
import 'dotenv/config';

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY!,
    model: process.env.GROQ_MODEL!
})

export default model;