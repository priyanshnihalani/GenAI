import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { ReadResourceResult } from "@modelcontextprotocol/sdk/types";
import { z } from 'zod'

const server = new McpServer(
    {
        name: 'codersgyan',
        version: '1.0.0',
        description: 'CodersGyan MCP Server',
    }
);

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
    }
})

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

server.registerResource("refund-policy", 'https://codersgyan.com/refund-policy', {
    title: 'Refund Policy',
    description: "CodersGyan Refund Policy",
    mimeType: "text/plain"
}, async (): Promise<ReadResourceResult> => {
    return {
        contents: [
            {
                uri: "https://codersgyan.com/refund-policy",
                text: `At Coder's Gyan, we are committed to providing high-quality, valuable programming courses and materials to our learners. To ensure your complete satisfaction and confidence in your purchase, we now offer a 100% risk-free, 23-day money-back guarantee. Your satisfaction is our priority.
1. 23 Day Money-Back Guarantee
We believe in the value of our courses, and we want you to feel confident in your decision. If you’re not satisfied with your purchase for any reason, you can request a full refund within 23 days of your purchase — no risk, no questions asked.
2. How to Request a Refund
To initiate a refund request within the 23-day window, simply contact us at hello@codersgyan.com with your order details, and our team will process your refund promptly.
3. Important Notes:
Some importent points related to our Refund Policy:
✔󠀿 Request Period: Refunds are only available within 23 days from the original purchase date.
✔󠀿 No Late Refunds: Refund requests will not be accepted after 23 days.
✔󠀿 One-Time Refund: Each course is eligible for a one-time refund per user only to prevent misuse.
✔󠀿 Content Usage Limit: Refunds are not applicable if a significant portion of the course has already been consumed. To maintain fairness, users who have watched more than 3 hours of content or have downloaded a notable amount of course material will not be eligible for a refund during the 23-day window.
4. Commitment to Quality
We want you to be confident in what you’re buying. That’s why we offer:
✔󠀿 Detailed Course Descriptions: Each course page outlines what you’ll learn, what’s included, and the skills you'll gain by the end of the course.
✔󠀿 Module Breakdown: We show the structure of our courses, including the lessons and topics covered in each section, so you know exactly what to expect.
✔󠀿 Preview Content: Access sample videos or introductory lessons for free, so you can evaluate our teaching style before making a purchase.
✔󠀿 Free Modules (when available): Some courses include complete modules available at no cost, giving you hands-on exposure to the learning experience.`
            }
        ]
    }
}

)

async function main() {
    const stdio = new StdioServerTransport();
    await server.connect(stdio);
    console.error('MCP Server running on stdio');
}

main().catch((error) => {
    console.error('Error running MCP Server:', error);
    process.exit(1);
})