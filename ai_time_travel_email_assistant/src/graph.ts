import { MemorySaver, StateGraph, START } from "@langchain/langgraph";
import { TimeTravelState } from "./state.js";
import { draftEmail, sendEmail } from "./nodes.js";

export const checkpointer = new MemorySaver();
const checkDraft = (state: typeof TimeTravelState.State) => {
    const lastMsg = state.messages[state.messages.length - 1];

    if (lastMsg && (lastMsg._getType() === "human" || lastMsg.constructor.name === "HumanMessage")) {
        const lastContent = (lastMsg.content as string).toLowerCase().trim();
        if (lastContent === "send" || lastContent === "yes" || lastContent === "approve") {
            return 'send';
        }
        return 'draft';
    }

    return '__end__';
};

export const app = new StateGraph(TimeTravelState)
    .addNode('draft', draftEmail)
    .addNode('send', sendEmail)
    .addEdge(START, 'draft')
    .addConditionalEdges('draft', checkDraft, {
        'draft': 'draft',
        'send': 'send',
        '__end__': '__end__'
    })
    .addEdge('send', '__end__')
    .compile({ checkpointer });