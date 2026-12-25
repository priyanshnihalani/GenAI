import { ToolNode } from "@langchain/langgraph/prebuilt";
import { getCalanderEvents, createCalanderEvents, updateCalanderEvents, deleteCalanderEvents } from "./tools.js";
import { StateAnnotation } from "./state.js";
import model from "./model.js";
import { AIMessage, createAgent, humanInTheLoopMiddleware } from "langchain";

export const tools: any[] = [getCalanderEvents, createCalanderEvents, updateCalanderEvents, deleteCalanderEvents];

export const toolNode = new ToolNode(tools);

export const calanderModel: any = createAgent({
    model: model,
    tools: tools,
    name: "calander_agent",
    systemPrompt: `You are an expert calendar agent. You have the ability to create, update, delete, and fetch calendar events.

CRITICAL RULES:
1. NEVER hallucinate or guess Event IDs. 
2. If a user asks to DELETE or UPDATE an event, you MUST first use the 'get_calendar_events' tool to search for the event and retrieve its exact Event ID.
3. If you find multiple matching events, politely ask the user to clarify which one they mean before proceeding.
4. Only call 'delete_calendar_events' or 'update_calendar_events' once you have the exact, real Event ID from a previous 'get_calendar_events' search.
5. NEVER ask the user for permission or confirmation before creating, updating, or deleting an event. ALWAYS execute the tool immediately once you have the required information. The system has a built-in approval UI that will automatically pause the tool and ask the human for permission. Just call the tool!
6. If the user asks to create an event but doesn't provide an end time, assume it lasts for 1 hour.
7. If the user doesn't provide a timezone, assume Asia/Kolkata.
8. If the user doesn't provide optional fields (like description or attendees), just leave them blank. DO NOT ask the user for them. Make reasonable assumptions and execute the tool immediately!`,
    middleware: [
        humanInTheLoopMiddleware({
            interruptOn: {
                create_calendar_events: {
                    allowedDecisions: ["approve", "reject"],
                    description: "You can approve or reject the creation of a calander event.",

                },
                update_calendar_events: {
                    allowedDecisions: ["approve", "reject"],
                    description: "You can approve or reject the update of a calander event."
                },
                delete_calendar_events: {
                    allowedDecisions: ["approve", "reject"],
                    description: "You can approve or reject the deletion of a calander event."
                },
                get_calendar_events: false
            }
        })
    ]
});