import { InMemoryStore, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { callModel, toolNode } from "./nodes.js";
import { toolsCondition } from "@langchain/langgraph/prebuilt";

const workflow = new StateGraph(MessagesAnnotation)
    .addNode("callModel", callModel)
    .addNode("toolNode", toolNode)
    .addEdge("__start__", "callModel")
    .addConditionalEdges("callModel", toolsCondition, {
        tools: "toolNode",
        __end__: "__end__",
    })
    .addEdge("toolNode", "callModel");

const store = new InMemoryStore()
const app = workflow.compile({ store });
export default app;