import { tool } from "@langchain/core/tools";
import type { LangGraphRunnableConfig } from "@langchain/langgraph";
import z from "zod";

const saveMemoryTool = tool(async ({ key, value }: { key: string, value: string }, config: LangGraphRunnableConfig) => {
    const store = config.store;
    if (!store) throw new Error('Memory store not found');

    const userId = (config.configurable?.userId as string) ?? "default_user";
    await store.put(["users", userId, "memories"], key, { value })
    return `Successfully remembered that ${key} is: ${value}`;
}, {
    name: 'save_memory',
    description: 'Save a user preference, personal facts, or detail to long-term memory. Use it when the user mentions something important that they want you to recall in the future.',
    schema: z.object({
        key: z.string(),
        value: z.string()
    })
})

const getMemoryTool = tool(async ({ key }: { key: string }, config: LangGraphRunnableConfig) => {
    const store = config.store;
    if (!store) throw new Error('Memory store not found');

    const userId = (config.configurable?.userId as string) ?? "default_user";
    const items = await store.search(['users', userId, "memories"])

    if (!items || items.length === 0) {
        return "No saved memories found for this user.";
    }
    return items.map((i) => `${i.key}: ${i.value?.value ?? JSON.stringify(i.value)}`).join("\n");

}, {
    name: 'get_memory',
    description: "Look up a previously saved fact or preference about the user from long-term memory.",
    schema: z.object({
        key: z.string().describe("The attribute or topic to retrieve"),
    }),
})

export { saveMemoryTool, getMemoryTool };