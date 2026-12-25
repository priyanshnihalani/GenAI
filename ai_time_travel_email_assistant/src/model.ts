import { ChatGroq } from "@langchain/groq";
import 'dotenv/config'

export const chatModel = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY!,
    model: process.env.GROQ_MODEL!,
})