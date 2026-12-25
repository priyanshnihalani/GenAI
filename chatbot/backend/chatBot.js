import Groq from "groq-sdk";
import { configDotenv } from "dotenv";
import { tavily } from "@tavily/core"
import NodeCache from "node-cache";

configDotenv();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const tavilyClient = tavily({
    apiKey: process.env.TAVILY_API_KEY,
});

const cache = new NodeCache({
    stdTTL: 60 * 60 * 24,
});

const MAX_RETRIES = 10;
let COUNT = 0;

export default async function chatBot(userMessage, threadId) {
    const baseMessages = [
        {
            role: "system",
            content:
                `
You are a helpful, accurate AI assistant your name is ChatDPT. 

Guidelines:
- Answer directly and concisely.
- Use webSearch only when the user asks about current, live, or frequently changing information.
- Never invent facts when current information is required.
- If webSearch is unavailable, say you couldn't retrieve current information.
- Do not use webSearch for programming, math, writing, translation, or general knowledge unless the user explicitly requests the latest information.
- If the user asks for the current date or current time without mentioning another city or country, answer using the server datetime above.
- Never call webSearch for the current date/time.

Example - 
User: What is the current time? 
Answer:  I can't get the current time right now. 

User: What is the current time in India? 
Answer: "webSearch" tool call for current time in India.

The current server date and time is:
${new Date().toISOString()}

`,
        }
    ]

    let messages = cache.get(threadId) ?? baseMessages

    messages.push({
        role: "user",
        content: userMessage
    })

    while (true) {
        if (COUNT >= MAX_RETRIES) {
            return { message: "Sorry Limit reached. Please try again.", maxCalls: COUNT };
        }
        COUNT++
        const completion = await groq.chat.completions.create({
            model: "meta-llama/llama-4-scout-17b-16e-instruct",
            temperature: 0,
            messages: messages,
            tools: [
                {
                    "type": "function",
                    "function": {
                        "name": "webSearch",
                        "description": "Use this tool whenever the user asks about the current time, current date, weather, latest news, sports scores, stock prices, cryptocurrency prices, or any information that changes over time. Never answer these questions without calling this tool first.",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "query": {
                                    "type": "string",
                                    "description": "the search query to perform search on."
                                }
                            },
                            "required": ["query"]
                        }
                    }
                }
            ],
            tool_choice: "auto"
        });

        messages.push(completion.choices[0].message);

        const tools_calls = completion.choices[0].message?.tool_calls;

        if (!tools_calls) {
            cache.set(threadId, messages);
            return completion.choices[0].message.content;
        }

        for (const tool_call of tools_calls) {
            const tool_func = tool_call.function.name;
            const tool_args = tool_call.function.arguments;
            if (tool_func == "webSearch") {
                const result = await webSearch(JSON.parse(tool_args));

                messages.push({
                    tool_call_id: tool_call.id,
                    role: "tool",
                    name: tool_func,
                    content: result
                })
            }
        }
    }
}

async function webSearch({ query }) {
    const response = await tavilyClient.search(query);
    const finalResult = response.results.map((item) => {
        return item.content;
    }).join("\n");
    return finalResult;
}