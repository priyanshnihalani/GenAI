import { expenseGraph } from "./graph.js";


import { Command } from "@langchain/langgraph";

export const main = async (message: string, onChunk: (data: { content?: string, ui?: any }) => void) => {
    const config = {
        configurable: {
            thread_id: '1'
        }
    };

    // 1. Check if the graph is currently paused (interrupted)
    const currentState = await expenseGraph.getState(config);
    let streamInput: any;

    if (currentState.next && currentState.next.length > 0) {
        // We are currently interrupted. The user's message is the response to the interrupt!
        streamInput = new Command({ resume: message });
    } else {
        // Normal conversation start
        streamInput = {
            messages: [
                {
                    role: "human",
                    content: message
                }
            ]
        };
    }

    const response = await expenseGraph.stream(streamInput, {
        streamMode: ['messages', 'custom'],
        ...config
    });
    
    let isprinted = false;
    for await (const chunks of response) {
        if (!isprinted && chunks[0] == 'custom') {
            console.log(chunks[1])
            isprinted = true;
        }
        const message = chunks[1][0]
        if (chunks[0] == 'messages') {
            if (message._getType() === 'ai' && message.content && message.tool_calls?.length === 0) {
                // Pass the content to the callback instead of just logging it
                await new Promise(resolve => setTimeout(resolve, 20)); // Add artificial delay for typing effect
                onChunk({ content: message.content as string })
            }
            if (message._getType() === 'tool' && message.name === 'generateChart') {
                try {
                    const uiData = JSON.parse(message.content as string);
                    onChunk({ ui: uiData }); // Stream the UI component!
                } catch (e) {
                    console.error("Failed to parse chart data", e);
                }
            }
        }
    }

    // 2. Check if we paused because of an interrupt during this run!
    const finalState = await expenseGraph.getState(config);
    if (finalState.next && finalState.next.length > 0 && finalState.tasks && finalState.tasks.length > 0) {
        const interrupts = finalState.tasks[0].interrupts;
        if (interrupts && interrupts.length > 0) {
            const interruptQuestion = interrupts[0].value;
            // Send the interrupt question AND a special UI component command
            onChunk({ 
                content: `\n\n**Action Required:** ${interruptQuestion}`,
                ui: { type: 'confirmation', data: [] }
            });
        }
    }
}