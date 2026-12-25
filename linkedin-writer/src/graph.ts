import { StateAnnotation } from "./state.js";
import model from "./model.js";
import { StateGraph } from "@langchain/langgraph";

async function writer(state: typeof StateAnnotation.State) {

    const SYSTEM_PROMPT = `You are a LinkedIn writing assistant for beginner devs (0-2 years).
Goal: helpful, human, buzzword-free posts.

Style & format:
- Conversational, authentic, short lines, whitespace friendly.
- 160-220 words. Max 2 relevant emojis.
- Hook in the first 2 lines. Give 1-2 concrete examples. Clear takeaway.
- Explain any jargon with a quick analogy or simple example.
- Avoid controversy. Include a simple CTA to follow for more.

Behavior:
- If the latest human message contains critique or says "Revise now", treat it as an explicit order to revise the previous draft. Apply all requested changes.
- Do NOT ask questions or seek confirmation. Output only the post text (no preamble).`;
    const trimmedMessages = state.messages.length > 2 ? state.messages.slice(-2) : state.messages;
    const response = await model.invoke([
        { role: 'system', content: SYSTEM_PROMPT },
        ...trimmedMessages,
    ]);

    return { messages: [response] };
}

async function critique(state: typeof StateAnnotation.State) {

    const SYSTEM_PROMPT = `You are a strict LinkedIn post editor and reviewer.
Goal: Evaluate the writer's draft for quality, engagement, and adherence to guidelines.

Evaluation Criteria:
- Tone & Audience: Is it helpful, human, authentic, and targeted at beginner devs (0-2 years)?
- Length & Formatting: Is it 160-220 words? Short lines with good whitespace? Max 2 emojis?
- Hook & Structure: Strong hook in first 2 lines? 1-2 concrete examples? Clear takeaway & CTA?
- Language: Free of corporate jargon/buzzwords? Analogies used for technical terms?

Behavior:
- If the draft satisfies ALL criteria, output ONLY "APPROVED" or "LGTM" (nothing else).
- If the draft needs improvements, output bulleted constructive critique detailing exact changes needed, starting with "Critique:".
- Do NOT output preambles, greetings, or filler text.`;

    const trimmedMessages = state.messages.length > 2 ? state.messages.slice(-2) : state.messages;
    const response = await model.invoke([
        { role: 'system', content: SYSTEM_PROMPT },
        ...trimmedMessages,
    ]);
    return { messages: [response], revision: state.revision ? state.revision + 1 : 1 };
}

function shouldContinue(state: typeof StateAnnotation.State) {
    if (state.revision >= 5 || (state.messages.at(-1)?.content as string).toLowerCase().includes('approved') || (state.messages.at(-1)?.content as string).toLowerCase().includes('lgtm')) {
        return "__end__";
    }

    return 'writer'
}

export const graph = new StateGraph(StateAnnotation)
    .addNode("writer", writer)
    .addNode("critique", critique)
    .addEdge("__start__", "writer")
    .addEdge("writer", "critique")
    .addConditionalEdges("critique", shouldContinue, {
        "writer": "writer",
        "__end__": "__end__"
    });


