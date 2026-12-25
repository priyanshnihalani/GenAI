import 'dotenv/config';
import supervisor from './src/supervisor.js';
import { HumanMessage } from "@langchain/core/messages";

async function testAgent() {
    console.log("Compiling supervisor...");
    const app_supervisor = supervisor.compile();
    
    console.log("Invoking agent...");
    const result = await app_supervisor.invoke({
        messages: [new HumanMessage("What's on my calendar for today?")]
    }, { configurable: { thread_id: "test1" } });

    const messages = result.messages;
    const lastMessage = messages[messages.length - 1];
    console.log("\nAgent Response:\n");
    console.log(lastMessage.content);
}

testAgent().catch(console.error);
