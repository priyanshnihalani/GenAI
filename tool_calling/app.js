import Groq from "groq-sdk";
import { configDotenv } from "dotenv";
import { tavily } from "@tavily/core"
import readline from "node:readline/promises"

configDotenv();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const tavilyClient = tavily({
    apiKey: process.env.TAVILY_API_KEY,
});

async function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    const messages = [
        {
            role: "system",
            content:
                `You are a helpful AI assistant.

You have access to a webSearch tool.

Whenever the user asks about:

- current time and date: ${new Date().toLocaleString()}
- weather
- latest news
- live sports
- stock prices
- cryptocurrency prices
- recent events
- anything that changes over time

If the information is not real-time, answer normally without using the tool.`,
        }
    ]

    while (true) {
        const questions = await rl.question("You: ")
        messages.push({
            role: "user",
            content: questions
        })
        if (questions.toLowerCase().includes("bye")) {
            console.log("Exiting the chat...");
            break;
        }
        while (true) {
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
                console.log("Assistant: ", completion.choices[0].message.content);
                break;
            }

            for (const tool_call of tools_calls) {
                const tool_func = tool_call.function.name;
                const tool_args = tool_call.function.arguments;
                if (tool_func == "webSearch") {
                    const result = await webSearch(JSON.parse(tool_args));
                    // console.log("Web Search Result: ", result);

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
    rl.close();
}

main();

async function webSearch({ query }) {
    // Here we will call the tavily api and get the weather of the city.
    console.log("Executing webSearch for query");
    const response = await tavilyClient.search(query);
    const finalResult = response.results.map((item) => {
        return item.content;
    }).join("\n");
    console.log("Web Search Result");
    return finalResult;
}