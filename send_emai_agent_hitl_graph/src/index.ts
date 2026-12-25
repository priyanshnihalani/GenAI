import { Command } from "@langchain/langgraph";
import graph from "./graph.js";
import { HumanMessage } from "langchain";
import * as readline from 'node:readline/promises';

const config = {
    configurable: {
        thread_id: "thread1"
    },
}
const main = async () => {
    const args = process.argv.slice(2);
    const resume = args[0] === "yes";

    const userInput = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    let isPaused = false;

    while (true) {
        let message: string = await userInput.question("You: ")

        if (message.trim() === "exit") {
            break;
        }

        let response;
        if (isPaused) {
            response = await graph.invoke(new Command({ resume: message.trim().toLowerCase() }), config);
        } else {
            response = await graph.invoke({ messages: [new HumanMessage(message)] }, config);
        }
        

        // Get the official state snapshot of the graph
        const state = await graph.getState(config);

        // If 'state.next' is not empty, it means the graph is paused!
        if (state.next.length > 0) {
            // The interrupt payload is stored in the pending tasks
            const interruptValue = state.tasks[0]?.interrupts[0]?.value;
            console.log(`\n[PAUSED] AI asks: "${interruptValue}" (Type 'yes' to approve, anything else to reject)`);
            isPaused = true;
        } else {
            const lastMessage = state.values.messages[state.values.messages.length - 1];
            // Since you used Command({ goto: "__end__" }), the AI might not generate a final text response if rejected, 
            // so we handle that cleanly here.
            console.log("\n[SUCCESS] AI:", lastMessage?.content || "(Task Aborted)");
            isPaused = false;
        }
    }
    userInput.close()
}

main();