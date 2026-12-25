import { tool } from "@langchain/core/tools";
import { z } from 'zod'
import { marketingStore, learningStore } from "./inject.js";

const marketingSupportSchema = z.object({
    query: z.string().describe('the marketing related question')
})

const learningSupportSchema = z.object({
    query: z.string().describe('the learning related question')
})

export const marketingSupportTool = tool(
    async ({ query }: { query: string }) => {
        const marketingRetrival = await marketingStore.similaritySearch(query, 3)
        const marketingDocuments = marketingRetrival.map((doc) => doc.pageContent).join("\n")

        return marketingDocuments;
    }, {
    name: 'marketingSupport',
    description: 'Use this tool when the user is asking about course prices, discounts, or any other marketing related information.',
    schema: marketingSupportSchema
})


export const learningSupportTool = tool(
    async ({ query }: { query: string }) => {
        const learningRetrival = await learningStore.similaritySearch(query, 3)
        const learningDocuments = learningRetrival.map((doc) => doc.pageContent).join("\n")

        return learningDocuments;
    }, {
    name: 'learningSupport',
    description: 'Use this tool when the user is asking about course content, assignments, or any other learning related information.',
    schema: learningSupportSchema
})


