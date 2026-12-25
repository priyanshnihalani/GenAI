import { GoogleGenAI, type FunctionDeclaration, type Tool, type Content } from "@google/genai";
import { Client } from "@modelcontextprotocol/sdk/client";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio";
import 'dotenv/config'
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp";

const GEMINI_API_KEY = process.env.GOOGLE_API_KEY!
if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set");
}


class McpClient {
    private mcp: Client;
    private ai: GoogleGenAI;
    private transport: StdioClientTransport | StreamableHTTPClientTransport | null = null;
    private tools: FunctionDeclaration[] = [];
    private messages: Content[] = [];

    constructor() {
        this.ai = new GoogleGenAI({
            apiKey: GEMINI_API_KEY,
        })

        this.mcp = new Client({
            name: 'mcp-client-1.0',
            version: "1.0.0"
        },
            { capabilities: {} }
        )
    }

    async listTool(mcp: Client) {
        const toolsResult = await mcp.listTools()
        if (toolsResult.tools) {

            this.tools = toolsResult.tools.map((tool) => {
                return {
                    name: tool.name,
                    description: tool.description,
                    parameters: tool.inputSchema
                } as any
            });
            return toolsResult
        }

        throw new Error("Failed to fetch tools")
    }

    async connectStdio(command: string, args: string[], env?: Record<string, string>) {
        const transport = new StdioClientTransport({
            command,
            args,
            env: env ?? {}
        })

        await this.mcp.connect(transport as any);
        console.log("Mcp connected")
        this.transport = transport;

        const tools = await this.listTool(this.mcp)
    }

    async connectStreamableHttp(url: string) {
        const transport = new StreamableHTTPClientTransport(new URL(url));
        await this.mcp.connect(transport as any);
        console.log("Mcp connected")
        this.transport = transport;

        const tools = await this.listTool(this.mcp)
        console.log("TOOLS", tools);
    }

    async processingQuery(query: string) {
        const messages: Content[] = [
            {
                role: "user",
                parts: [
                    {
                        text: query,
                    }
                ]
            }
        ]

        const generateContent = await this.ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: messages,
            config: {
                tools: [
                    {
                        functionDeclarations: this.tools
                    }
                ]
            }
        })

        const candidate = generateContent.candidates![0];
        const part = candidate?.content?.parts![0];

        if (part?.functionCall) {
            const { name, args } = part.functionCall;
            const toolResult = await this.mcp.callTool({
                name: name!,
                arguments: args as Record<string, any>
            })

            console.log("TOOL RESULT", toolResult)

            messages.push(candidate!.content!)
            messages.push({
                role: "user",
                parts: [
                    {
                        functionResponse: {
                            name: name!,
                            response: { result: toolResult }
                        }

                    }
                ]
            })

            const finalResponse = await this.ai.models.generateContent({
                model: "gemini-3.6-flash",
                contents: messages,
            });

            console.log("FINAL RESPONSE", finalResponse.text)
        }
        else {
            console.log("DIRECT RESPONSE", generateContent.text)
        }
    }
}

const main = async () => {
    try {

        const client = new McpClient()
        // if (!process.argv[2]) {
        //     throw new Error("Please provide the command to run");
        // }
        // await client.connectStdio(process.argv[2], process.argv.slice(3));
        await client.connectStreamableHttp("http://localhost:3000/mcp")
        await client.processingQuery("give me the list of enrolled students");
    }
    catch (error) {
        console.log(error)
    }
}
main()