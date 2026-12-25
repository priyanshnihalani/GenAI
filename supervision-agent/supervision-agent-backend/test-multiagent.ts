import 'dotenv/config';
import supervisor from './src/supervisor.js';
import { HumanMessage, AIMessage, ToolMessage } from "@langchain/core/messages";
import fs from 'fs';
import { MemorySaver } from "@langchain/langgraph";

async function runTest() {
    console.log("Compiling supervisor...");
    const checkpointer = new MemorySaver();
    const app_supervisor = supervisor.compile({ checkpointer });
    
    let chatLog = "# Multi-Agent Supervisor Test Log\n\n";

    async function invokeWithRetry(message: string, thread_id: string) {
        let retries = 5;
        while (retries > 0) {
            try {
                return await app_supervisor.invoke({
                    messages: [new HumanMessage(message)]
                }, { configurable: { thread_id } });
            } catch (error: any) {
                if (error.status === 429 || error.message?.includes('429')) {
                    console.log("Rate limited, waiting 40 seconds...");
                    await new Promise(resolve => setTimeout(resolve, 40000));
                    retries--;
                } else {
                    throw error;
                }
            }
        }
        throw new Error("Max retries exceeded");
    }

    // 1. Ask it to do research
    const researchQuery = "Can you research what LangGraph is and give me a 2 sentence summary?";
    console.log("User:", researchQuery);
    chatLog += `## User:\n${researchQuery}\n\n`;

    let result = await invokeWithRetry(researchQuery, "test-multi-agent");

    let lastMessage = result.messages[result.messages.length - 1];
    console.log("Agent:", lastMessage.content);
    chatLog += `## Agent:\n${lastMessage.content}\n\n`;

    console.log("Waiting 30 seconds to avoid Groq rate limit...");
    await new Promise(resolve => setTimeout(resolve, 30000));

    // 2. Ask it to create a calendar event based on the research
    const eventQuery = "Can you create a 30-minute calendar event tomorrow at 3 PM to discuss LangGraph based on your research?";
    console.log("User:", eventQuery);
    chatLog += `## User:\n${eventQuery}\n\n`;

    result = await invokeWithRetry(eventQuery, "test-multi-agent");

    lastMessage = result.messages[result.messages.length - 1];
    console.log("Agent:", lastMessage.content);
    chatLog += `## Agent:\n${lastMessage.content}\n\n`;

    // 3. Optional: let's dump the full conversation state
    chatLog += `\n\n## Full Internal Message Log\n`;
    for (const msg of result.messages) {
        if (msg instanceof HumanMessage) {
            chatLog += `**[Human]**: ${msg.content}\n`;
        } else if (msg instanceof AIMessage) {
            chatLog += `**[AI]**: ${msg.content}\n`;
            if (msg.tool_calls && msg.tool_calls.length > 0) {
                chatLog += `  *Tool Calls*: ${JSON.stringify(msg.tool_calls)}\n`;
            }
        } else if (msg instanceof ToolMessage) {
            chatLog += `**[Tool (${msg.name})]**: ${msg.content}\n`;
        } else {
            chatLog += `**[Other (${msg._getType()})]**: ${msg.content}\n`;
        }
    }

    // Write log to file
    fs.writeFileSync('chat-log.md', chatLog);
    console.log("\nChat log successfully saved to chat-log.md");
}

runTest().catch(console.error);
