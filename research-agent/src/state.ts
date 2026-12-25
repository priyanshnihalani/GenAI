import { Annotation, MessagesAnnotation } from "@langchain/langgraph";
import { z } from "zod";

export const reflexionSchema = z.object({
    response: z.string().describe("Response about the query"),
    critique: z.object({
        missing: z.string().describe("Missing information"),
        superfluous: z.string().describe("Superfluous information"),
    }),
    searchQueries: z.array(z.string()).describe("Search queries to research information and improve the response"),
});

export const revisionSchema = z.object({
    response: z.string().describe("Response about the query"),
    citations: z.array(z.string()).describe("Citations of the response"),
    critique: z.object({
        missing: z.string().describe("Missing information"),
        superfluous: z.string().describe("Superfluous information"),
    }),
    searchQueries: z.array(z.string()).describe("Search queries to research information and improve the response"),
});

export const StateAnnotation = Annotation.Root({
    ...MessagesAnnotation.spec,
    revision: Annotation<number>({
        value: (x, y) => x + y,
        default: () => 0,
    }),
});