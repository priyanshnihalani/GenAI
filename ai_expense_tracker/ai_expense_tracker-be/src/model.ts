import { ChatGroq } from "@langchain/groq";
import 'dotenv/config'
const model = new ChatGroq({
    model: process.env.GROQ_MODEL!,
    apiKey: process.env.GROQ_API_KEY!,
    temperature: 0,
    maxTokens: 2048,
    streaming: true
})

export default model