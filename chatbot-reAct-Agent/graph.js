/**
 * Bring The LLM
 * Build The Graph
 * Invoke the agent
 * Add the memory
 * Display the output
*/

import { ChatGroq } from '@langchain/groq'
import { END, MessagesAnnotation, StateGraph, MemorySaver } from '@langchain/langgraph'
import 'dotenv/config'
import { TavilySearch } from '@langchain/tavily'
import { tool } from '@langchain/core/tools'
import { z } from 'zod'
import { ToolNode } from '@langchain/langgraph/prebuilt'
import { writeFileSync } from 'node:fs'
import readline from 'node:readline/promises'


/**
 * Memory 
 */

const memory = new MemorySaver();
const config = { configurable: { thread_id: '1' } }

/**
 * Tools Defination 
 */

const tavilyTool = new TavilySearch({
    tavilyApiKey: process.env.TAVILY_API_KEY,
    topic: 'general',
    maxResults: 3
})

const getCalanderEventTool = tool(async ({ query }) => {
    return JSON.stringify([{ title: 'meeting with radha and krishna', time: '12 am', location: 'gaulok' }])
}, {
    name: 'get-calander-events',
    description: 'call to get the calander events',
    schema: z.object({
        query: z.string().describe('query to fetch calander events')
    })
})

const tools = [tavilyTool, getCalanderEventTool];
const toolNode = new ToolNode(tools);

/**
 * Intializing LLM
*/

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: process.env.GROQ_MODEL,
    temperature: 0.8,
    maxTokens: 800,
}).bindTools(tools)


/**
 *  Model Calling
 */

async function callModel(state) {
    // console.log("calling the llm");
    const response = await model.invoke(state.messages);
    // console.log("Response in callModel: ", response)
    return { messages: [response] };
}

/**
 * Decide to continue or not
 */

function shouldContinue(state) {
    const lastMessage = state.messages[state.messages.length - 1];
    if (lastMessage.tool_calls?.length > 0) {
        return "tools";
    }
    return "__end__";
}

/**
 * Build The Graph
*/

const graph = new StateGraph(MessagesAnnotation)

/**
 * Adding the nodes
*/

graph.addNode("callModel", callModel);
graph.addNode("tools", toolNode);

/**
 * Adding the edges
*/

graph.addEdge("__start__", "callModel");
graph.addConditionalEdges("callModel", shouldContinue, {
    '__end__': END,
    'tools': "tools"
})
graph.addEdge("tools", "callModel");

const graphAgent = graph.compile({ checkpointer: memory });

/**
 * Invocation of the graph
*/

async function main() {

    const query = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    while (true) {

        const userQuery = await query.question('User: ')

        if (userQuery.trim().toLowerCase() == 'exit') {
            console.log("Bye! Bye!");
            break;
        }
        const graphState = await graphAgent.invoke({
            messages: [
                {
                    role: 'system',
                    content: "you are a helpful assistant. your name is Jony"
                },
                {
                    role: 'human',
                    content: userQuery,
                }
            ]
        }, config
        );

        // const drawableGraphGraphState = await graphAgent.getGraphAsync();
        // const graphStateImage = await drawableGraphGraphState.drawMermaidPng()
        // const graphStateArrayBuffer = await graphStateImage.arrayBuffer();
        // const filepath = './graphStateAgent.png'
        // writeFileSync(filepath, new Uint8Array(graphStateArrayBuffer))
        // console.log("graph saved to graphState.png");

        console.log(graphState.messages[graphState.messages.length - 1].content)
    }
    query.close()
}

main();