import { StateGraph } from "@langchain/langgraph";
import { StateAnnotation } from "./state.js";
import { responder, searchExecuter, reflexion } from "./research_agent.js";

const getNextStep = (state: typeof StateAnnotation.State) => {
    const lastMessage = state.messages[state.messages.length - 1];
    if (!lastMessage) {
        return "__end__";
    }
    if (typeof lastMessage.content !== "string") {
        return "__end__";
    }
    const parsed = JSON.parse(lastMessage.content);
    if (parsed.revision < 3) {
        return "respond";
    }
    return "__end__";
}

export const research_graph = new StateGraph(StateAnnotation)
    .addNode("respond", responder)
    .addNode("search", searchExecuter)
    .addNode("reflexion", reflexion)
    .addEdge("__start__", "respond")
    .addEdge("respond", "search")
    .addEdge("search", "reflexion")
    .addConditionalEdges("reflexion", getNextStep, {
        "respond": "respond",
        "__end__": "__end__",
    })
    .compile();
    


export default research_graph;