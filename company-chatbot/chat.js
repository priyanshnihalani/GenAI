import Groq from "groq-sdk";
import readline from "node:readline/promises";
import { config } from 'dotenv'
import { vectorStore } from "./prepare-inject.js";

config()

export async function chat() {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const r1 = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    while (true) {
        const message = await r1.question("You: ")
        if (message.toLowerCase() === "exit") break;
        //retrival
        const relevantChunks = await vectorStore.similaritySearch(message, 3)
        const combinedChunks = relevantChunks.map((chunk) => chunk.pageContent).join("\n")

        //retrieval augmented generation
        const chatCompletion = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: `You are an assistant for PayNova and answers questions about the company using the following context:
                    ${combinedChunks}`,
                },
                {
                    role: "user",
                    content: message,
                },
            ],
        });
        console.log("Agent:", chatCompletion.choices[0]?.message?.content);
    }
    r1.close()

}

chat()