import { MessagesAnnotation, type LangGraphRunnableConfig } from "@langchain/langgraph"
import model from "./model.js"
import { tools } from "./tools.js"
import { ToolNode } from "@langchain/langgraph/prebuilt"
import { MessageSchema, type Message } from "./message.js"

export const callModel = async (state: typeof MessagesAnnotation.State, config: LangGraphRunnableConfig) => {
    const messages = state.messages;
    const modelWithTools = model.bindTools(tools);

    const systemMessage = {
        role: "system",
        content: `You are an AI assistant that manages user expenses in a SQLite database table named 'expenses'.
Current date and time: ${new Date().toLocaleString()}

Database Schema:
Table name: expenses
Columns:
- id: INTEGER PRIMARY KEY AUTOINCREMENT
- title: TEXT
- amount: REAL
- date: TEXT (YYYY-MM-DD)
- category: TEXT
- description: TEXT

Rules:
1. When asked to get, calculate, insert, update, or visualize expenses, ALWAYS invoke the appropriate tool (e.g. getExpenses or generateChart) to run the SQLite query against the database.
2. DO NOT return the SQL query text as your final response unless the user explicitly asks for the raw query.
3. Once the tool returns data from the database, present the final output/result to the user.
4. Final responses should be plain conversational text. Do NOT output raw JSON formatting in your response.
5. Do NOT perform or execute any harmful/destructive operations like DROP TABLE or DROP DATABASE.
6. If the user asks for a chart or visualization, you MUST call the 'generateChart' tool. Do NOT try to include chart data in your text response.
`
    };

    config.writer?.("Calling GROQ...")
    const response = await modelWithTools.invoke([
        systemMessage,
        ...messages
    ]);

    return { messages: [response] };
}


export const toolNode = new ToolNode(tools);