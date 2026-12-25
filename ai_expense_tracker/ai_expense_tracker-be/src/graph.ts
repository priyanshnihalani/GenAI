import { StateGraph, START, END, MemorySaver } from "@langchain/langgraph";
import { MessagesAnnotation } from "@langchain/langgraph";
import { callModel, toolNode } from "./nodes.js";
import { toolsCondition } from "@langchain/langgraph/prebuilt";

const graph = new StateGraph(MessagesAnnotation)
    .addNode('callModel', callModel)
    .addNode('toolNode', toolNode)
    .addEdge(START, 'callModel')
    .addConditionalEdges('callModel', toolsCondition, {
        'tools': 'toolNode',
        '__end__': END
    })
    .addEdge('toolNode', 'callModel');

export const expenseGraph = graph.compile({checkpointer: new MemorySaver()});