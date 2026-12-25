import readline from 'readline/promises'
import app from './graph.js';
import { HumanMessage } from '@langchain/core/messages';

const main = async () => {
    const readInput = readline.createInterface({ input: process.stdin, output: process.stdout });

    console.log("==================================================");
    console.log("Gemini Assistant with Long-Term Memory (CLI)");
    console.log("Type your message and press Enter (Type 'exit' to quit)");
    console.log("==================================================\n");

    const userId = "user1" //simulated user

    while (true) {

        const userInput = await readInput.question("You: ");

        if (userInput.trim().toLowerCase() === "exit") {
            console.log("Goodbye!");
            readInput.close();
            break;
        }
        if (!userInput.trim()) continue;

        const result = await app.invoke(
            {
                messages: [new HumanMessage(userInput)],
            },
            {
                configurable: {
                    userId,
                },
            }
        );

        const lastMessage = result.messages?.[result?.messages?.length - 1];
        if (lastMessage) console.log(`\nGemini: ${lastMessage.content}\n`);
    }
}

main()