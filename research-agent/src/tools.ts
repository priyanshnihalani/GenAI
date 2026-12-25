import { TavilySearch } from "@langchain/tavily";

const searchEngine = new TavilySearch({
    maxResults: 5,
});

export const webSearch = async (
    queries: { query: string }[]
) => {
    const searchResults = await searchEngine.batch(queries as any);
    return searchResults;
};