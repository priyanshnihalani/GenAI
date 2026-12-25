import { ChatGroq } from '@langchain/groq'
import 'dotenv/config'
import { createAgent } from 'langchain'
import { TavilySearch } from '@langchain/tavily'
import { tool } from '@langchain/core/tools'
import { z } from 'zod'
import { writeFileSync } from 'node:fs'
import readline from 'node:readline/promises'
import { MemorySaver } from '@langchain/langgraph'
import { threadId } from 'node:worker_threads'

async function main() {

    const model = new ChatGroq({
        apiKey: process.env.GROQ_API_KEY,
        model: process.env.GROQ_MODEL,
        temperature: 1
    })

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

    const checkpointer = new MemorySaver()

    const agent = createAgent({
        model,
        tools: [tavilyTool, getCalanderEventTool],
        checkpointer
    })

    const r1 = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })


    while (true) {
        const userQuery = await r1.question("User: ")
        if (userQuery.trim().toLowerCase() == 'exit') {
            console.log("Bye! Bye!")
            break;
        }

        const result = await agent.invoke({
            messages: [
                {
                    role: 'human',
                    content: userQuery,
                }
            ]
        }, { configurable: { thread_id: '1' } })

        // const drawableGraphGraphState = await agent.getGraphAsync();
        // const graphStateImage = await drawableGraphGraphState.drawMermaidPng()
        // const graphStateArrayBuffer = await graphStateImage.arrayBuffer();
        // const filepath = './graphState.png'
        // writeFileSync(filepath, new Uint8Array(graphStateArrayBuffer))
        console.log(result.messages[result.messages.length - 1].content);
    }
    r1.close()

}

main()