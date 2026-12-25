import { MemorySaver, StateGraph } from "@langchain/langgraph";
import { StateAnnotation } from "./state.js";
import model from "./model.js";
import { marketingSupportTool, learningSupportTool } from "./tool.js";
import { ToolNode, toolsCondition } from '@langchain/langgraph/prebuilt';
import readline  from 'readline/promises'
const checkPointer = new MemorySaver()
const config = {
    configurable: {
        thread_id: "thread_1"
    }
}
const frontDeskSupport = async (state: typeof StateAnnotation.State) => {
    const SYSTEM_PROMPT = `You are frontdesk support staff for Oyan.
- If the user asks about pricing, fees, discounts, promo codes, scholarships, or REFUND POLICIES: 
  Say: "I'll connect you with our Marketing Team who has access to the latest details. One moment, please."
- If the user asks about course syllabus, curriculum, topics, projects, or prerequisites: 
  Say: "I'll connect you with our Learning Team who can give you full details on the curriculum. One moment, please."
- For general greetings or questions about who Oyan is:
  Respond directly and conversationally.`;
    const supportResponse = await model.invoke([
        { role: 'system', content: SYSTEM_PROMPT },
        ...state.messages,
    ]);

    const CATEGORIZATION_SYSTEM_PROMPT = `You are an internal classifier for customer support routing.
Read the user's query and classify which department must handle it:
Output ONLY a JSON object in this exact format:
{
  "nextRepresentative": "marketing" | "learning" | "frontdesk"
}
Rules:
- "marketing": User asks about prices, fees, discounts, promo codes, scholarships, or refund policies.
- "learning": User asks about course content, syllabus, projects, prerequisites, or technical help.
- "frontdesk": User is engaging in casual chat, greetings, or asking general info about who Oyan is.`;
    const categorizeResponse = await model.invoke([
        { role: 'system', content: CATEGORIZATION_SYSTEM_PROMPT },
        ...state.messages,
    ], {
        response_format: { type: 'json_object' }
    });
    let nextRepresentative = "frontdesk";
    try {
        const categorizeOutput = JSON.parse(categorizeResponse.content as string);
        nextRepresentative = categorizeOutput.nextRepresentative || "frontdesk";
    } catch (e) {
        console.error("Failed to parse classification output:", e);
    }
    return { messages: [supportResponse], nextRepresentative };
};

const marketingSupport = async (state: typeof StateAnnotation.State) => {
    const SYSTEM_PROMPT = `You are marketing support staff for Oyan.
You handle questions regarding course fees, pricing, discounts, payment plans, and REFUND POLICIES.
You MUST call your marketingSupport tool to search the vector database for information on fees, pricing, discounts, or refund policies.
Do not say you lack information until AFTER you have called the marketingSupport tool.`;

    let trimmed_conversation = state.messages;

    if (trimmed_conversation.at(-1)?.type === 'ai') {
        trimmed_conversation = trimmed_conversation.slice(0, -1);
    }

    const marketingModel = model.bindTools([marketingSupportTool]);
    const marketingSupportResponse = await marketingModel.invoke([
        { role: 'system', content: SYSTEM_PROMPT },
        ...trimmed_conversation,
    ]);

    return { messages: [marketingSupportResponse] };
};

const learningSupport = async (state: typeof StateAnnotation.State) => {
    const SYSTEM_PROMPT = `You are learning support staff for Oyan. 
You handle questions regarding course curriculum, syllabus, topics, capstone projects, prerequisites, MENTORSHIP, CODE REVIEWS, LIVE OFFICE HOURS, and TECHNICAL SUPPORT.
You MUST call your learningSupport tool to search the vector database for information on curriculum, projects, prerequisites, or mentor/technical support.
Do not say you lack information until AFTER you have called the learningSupport tool.`;

    let trimmed_conversation = state.messages;

    if (trimmed_conversation.at(-1)?.type === 'ai') {
        trimmed_conversation = trimmed_conversation.slice(0, -1);
    }

    const learningModel = model.bindTools([learningSupportTool]);
    const learningSupportResponse = await learningModel.invoke([
        { role: 'system', content: SYSTEM_PROMPT },
        ...trimmed_conversation,
    ]);

    return { messages: [learningSupportResponse] };
};

const whoIsNext = (state: typeof StateAnnotation.State) => {
    if (state.nextRepresentative?.includes('marketing')) return 'marketing';
    if (state.nextRepresentative?.includes('learning')) return 'learning';
    return '__end__';
};

const marketingSupportTools = new ToolNode([marketingSupportTool]);
const learningSupportTools = new ToolNode([learningSupportTool]);

const graph = new StateGraph(StateAnnotation)
    .addNode('frontdesk', frontDeskSupport)
    .addNode('marketing', marketingSupport)
    .addNode('learning', learningSupport)
    .addNode('marketingSupportTools', marketingSupportTools)
    .addNode('learningSupportTools', learningSupportTools)
    .addEdge("__start__", 'frontdesk')
    .addConditionalEdges('frontdesk', whoIsNext, {
        marketing: 'marketing',
        learning: 'learning',
        '__end__': '__end__'
    })
    .addConditionalEdges('marketing', toolsCondition, {
        'tools': 'marketingSupportTools',
        '__end__': '__end__'
    })
    .addConditionalEdges('learning', toolsCondition, {
        'tools': 'learningSupportTools',
        '__end__': '__end__'
    })
    .addEdge('marketingSupportTools', 'marketing')
    .addEdge('learningSupportTools', 'learning');

const app = graph.compile({ checkpointer: checkPointer });

async function main() {
    const readInput = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })
    while (true) {
        const userMessage = await readInput.question("You: ")
        if (userMessage == 'exit') break;
        const streams = await app.stream({
            messages: [
                {
                    role: 'user',
                    content: userMessage
                }
            ]
        }, config);


        for await (const chunk of streams) {
            if (chunk['learning']) {
                console.log("AI: " + chunk['learning']?.messages?.at(-1)?.content)
            }
            if (chunk['marketing']) {
                console.log("AI: " + chunk['marketing']?.messages?.at(-1)?.content)
            }
            if (chunk['frontdesk']) {
                console.log("AI: " + chunk['frontdesk']?.messages?.at(-1)?.content)
            }
        }


    }
    readInput.close()
}


main();
