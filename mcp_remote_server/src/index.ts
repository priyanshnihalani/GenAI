import { StreamableHTTPTransport } from "@hono/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ReadResourceResult } from "@modelcontextprotocol/sdk/types";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { z } from 'zod';
import { serve } from "@hono/node-server";

const server = new McpServer({
    name: 'codersgyan',
    version: '1.0.0',
    description: 'CodersGyan MCP Server',
});

// Tools
server.registerTool("get_all_students", {
    description: 'Get all students with enrollment information',
    inputSchema: z.object({
        limit: z.number().optional().describe('Limit the number of students to return'),
    })
}, async ({ limit }) => {
    const students = [
        { name: 'John Doe', enrollment_number: '123456789', enrollment_year: 2022, roll_number: 'A123' },
        { name: 'Jane Doe', enrollment_number: '123456788', enrollment_year: 2022, roll_number: 'A124' },
        { name: 'Bob Smith', enrollment_number: '123456787', enrollment_year: 2022, roll_number: 'A125' },
        { name: 'Alice Johnson', enrollment_number: '123456786', enrollment_year: 2022, roll_number: 'A126' },
        { name: 'Mike Johnson', enrollment_number: '123456785', enrollment_year: 2022, roll_number: 'A127' }
    ];

    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(students.slice(0, limit)),
            },
        ],
    };
});

// Prompts
server.registerPrompt('ask_student_about_roll_number', {
    title: "Ask student about roll number",
    description: "Ask student about roll number",
    argsSchema: {
        student_name: z.string().describe('Student name'),
    }
}, async ({ student_name }) => {
    return {
        messages: [
            {
                role: 'user',
                content: {
                    type: 'text',
                    text: `Do you know ${student_name}'s roll number?`,
                },
            },
        ],
    };
});

// Resources
server.registerResource("refund-policy", 'https://codersgyan.com/refund-policy', {
    title: 'Refund Policy',
    description: "CodersGyan Refund Policy",
    mimeType: "text/plain"
}, async (): Promise<ReadResourceResult> => {
    return {
        contents: [
            {
                uri: "https://codersgyan.com/refund-policy",
                text: `At Coder's Gyan, we are committed to providing high-quality, valuable programming courses...`
            }
        ]
    };
});

async function main() {
    const app = new Hono();
    const transport = new StreamableHTTPTransport();

    // 1. Enable CORS for all incoming Claude / web requests
    app.use("*", cors({
        origin: "*",
        allowMethods: ["GET", "POST", "OPTIONS"],
        allowHeaders: ["Content-Type", "Authorization", "Accept", "mcp-session-id"],
        exposeHeaders: ["Content-Type", "mcp-session-id"],
    }));

    // 2. Health check
    app.get("/", (c) => c.text("MCP Server is running"));

    // 3. Connect MCP server to transport
    await server.connect(transport);

    // 4. Handle both GET and POST for MCP
    app.all("/mcp", async (c) => {
        return transport.handleRequest(c);
    });

    serve({
        port: 3000,
        fetch: app.fetch,
    });

    console.log("MCP Server running on port 3000");
}

main().catch((error) => {
    console.error('Error running MCP Server:', error);
    process.exit(1);
});