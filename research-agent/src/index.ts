import graph from "./graph.js";
import { HumanMessage } from "@langchain/core/messages";

async function main() {

    const state = await graph.invoke({
        messages: [
            new HumanMessage({ content: "What is the status of AI in 2026?" }),
        ],
    });

    const finalResult = JSON.parse(state.messages[state.messages.length - 1]!.content as string);

    console.log(finalResult.response);
}

main().catch(console.error);