import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { draftEmail, sendMail, sendEmailTool } from "./node.js";
import { END, MemorySaver } from "@langchain/langgraph";
import { toolsCondition } from "@langchain/langgraph/prebuilt";

const checkPointer = new MemorySaver();
const graph = new StateGraph(MessagesAnnotation)
    .addNode("draft", draftEmail)
    .addNode("send", sendMail)
    .addNode("tools", sendEmailTool)
    .addEdge("__start__", "draft")
    .addEdge("draft", "send")
    .addConditionalEdges("send", toolsCondition)
    .addEdge("tools", END)
    .compile({ checkpointer: checkPointer });


export default graph;
