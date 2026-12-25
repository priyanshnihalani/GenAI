import {
    reflexionSchema,
    revisionSchema,
    type StateAnnotation,
} from "./state.js";

import "dotenv/config";
import model from "./model.js";
import { webSearch } from "./tools.js";
import { AIMessage } from "@langchain/core/messages";

export const responder = async (
    state: typeof StateAnnotation.State
) => {

    const currentDateTime = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Kolkata",
        hour12: false,
    });

    const SYSTEM_PROMPT = `You are an expert researcher.

Current time: ${currentDateTime}

1. Provide a detailed ~250 word answer.
2. Reflect and critique your answer. Be severe to maximize improvement.
3. Recommend max 3 search queries to research information and improve your answer.`;

    const response = await model
        .withStructuredOutput(reflexionSchema)
        .invoke([
            {
                role: "system",
                content: SYSTEM_PROMPT,
            },
            ...state.messages,
        ]);


    return {
        messages: [
            new AIMessage(JSON.stringify(response)),
        ],
    };
};


export const searchExecuter = async (
    state: typeof StateAnnotation.State
) => {

    const lastMessage =
        state.messages[state.messages.length - 1] as AIMessage;

    if (typeof lastMessage.content !== "string") {
        throw new Error("Expected AIMessage content to be a string");
    }

    const parsed = JSON.parse(lastMessage.content) as {
        response: string;
        critique: {
            missing: string;
            superfluous: string;
        };
        searchQueries: string[];
    };


    const modifiedQueries = parsed.searchQueries.map((query) => ({
        query,
    }));

    const searchResults = await webSearch(modifiedQueries);

    return {
        messages: [
            new AIMessage(JSON.stringify(searchResults)),
        ],
    };
};


export const reflexion = async (
    state: typeof StateAnnotation.State
) => {

    const SYSTEM_PROMPT = `
You are an expert research editor.

Improve the previous answer using the provided search results.

Rules:
- Write approximately 250 words.
- Keep response concise.
- Include only important factual information.
- citations must contain short source references only.
- critique.missing must be concise.
- critique.superfluous must be concise.
- searchQueries must contain at most 3 short queries.
- Do not include markdown outside the structured fields.
`;

    const response = await model
        .withStructuredOutput(revisionSchema)
        .invoke([
            {
                role: "system",
                content: SYSTEM_PROMPT,
            },
            ...state.messages,
        ]);


    return {
        messages: [
            new AIMessage(JSON.stringify(response)),
        ],
        revision: 1,
    };
};