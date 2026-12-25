import 'dotenv/config';
import supervisor from './src/supervisor.js';
import { HumanMessage, AIMessage, ToolMessage } from "@langchain/core/messages";
import fs from 'fs';
import { MemorySaver, Command } from "@langchain/langgraph";

async function runHitlTest() {
    console.log("Compiling supervisor with checkpointer...");
    const checkpointer = new MemorySaver();
    const app_supervisor = supervisor.compile({ checkpointer });
    const config = { configurable: { thread_id: "hitl-test-1" } };
    
    let mdLog = "# Human-In-The-Loop Middleware Test Log\n\n";

    // 1. Initial Request
    const eventQuery = "Please create a 30-minute calendar event tomorrow at 3 PM called 'Discuss LangGraph'.";
    console.log("\n[User]:", eventQuery);
    mdLog += `## 1. Initial Request\n**User:** ${eventQuery}\n\n`;

    console.log("Invoking agent... (expecting it to pause for approval)");
    let result = await app_supervisor.invoke({
        messages: [new HumanMessage(eventQuery)]
    }, config);

    // 2. Agent Pauses (Middleware interception)
    const state = await app_supervisor.getState(config);
    // When using `interrupt()`, the state.next array usually tells us where it's paused.
    console.log("\n[System]: Graph paused!");
    
    mdLog += `## 2. Graph Interrupted\n`;
    mdLog += `The graph hit the \`humanInTheLoopMiddleware\` because the LLM attempted to call \`createCalanderEvents\`.\n\n`;

    // 3. Rejecting the action with a custom message
    console.log("\n[Human Action]: Rejecting the calendar creation with a custom message...");
    const rejectDecision = {
        type: "reject",
        message: "I changed my mind. I am busy at 3 PM. Please schedule it for 4 PM instead."
    };

    mdLog += `## 3. Human Rejection\n`;
    mdLog += `**Decision Passed Back:**\n\`\`\`json\n${JSON.stringify(rejectDecision, null, 2)}\n\`\`\`\n\n`;

    // 4. Resume the graph with the decision
    console.log("Resuming graph execution...");
    result = await app_supervisor.invoke(
        new Command({ resume: rejectDecision }), 
        config
    );

    // 5. Agent processes rejection and tries again
    const lastMessage = result.messages[result.messages.length - 1];
    console.log("\n[Agent]:", lastMessage.content);
    
    mdLog += `## 4. Final Agent Response\n**Agent:** ${lastMessage.content}\n\n`;

    mdLog += `## 5. Full Internal Message Log\n`;
    for (const msg of result.messages) {
        if (msg instanceof HumanMessage) {
            mdLog += `**[Human]**: ${msg.content}\n`;
        } else if (msg instanceof AIMessage) {
            mdLog += `**[AI]**: ${msg.content}\n`;
            if (msg.tool_calls && msg.tool_calls.length > 0) {
                mdLog += `  *Tool Calls*: ${JSON.stringify(msg.tool_calls)}\n`;
            }
        } else if (msg instanceof ToolMessage) {
            mdLog += `**[Tool (${msg.name})]**: ${msg.content}\n`;
        } else {
            mdLog += `**[Other (${msg._getType()})]**: ${msg.content}\n`;
        }
    }

    fs.writeFileSync('hitl-log.md', mdLog);
    console.log("\n✅ Test complete! Log saved to hitl-log.md");
}

runHitlTest().catch(console.error);
