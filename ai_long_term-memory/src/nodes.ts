import { ToolNode } from "@langchain/langgraph/prebuilt";
import model from "./model.js";
import { getMemoryTool, saveMemoryTool } from "./tool.js";
import { MessagesAnnotation } from "@langchain/langgraph";
import { SystemMessage } from "@langchain/core/messages";

const callModel = async (state: typeof MessagesAnnotation.State) => {
    const systemPrompt = new SystemMessage(
        "You are a helpful, friendly assistant.\n" +
        "- If you need past user preferences or information, call the `get_memory` tool.\n" +
        "- If the user asks you to remember something, call the `save_memory` tool.\n" +
        "- Always synthesize memories into a natural, conversational response that directly answers the user like a human."
    )

    const result = await model.invoke([systemPrompt, ...state.messages])
    return { messages: [result] }
}

const toolNode = new ToolNode([getMemoryTool, saveMemoryTool]);


export { callModel, toolNode };