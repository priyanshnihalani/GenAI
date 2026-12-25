import { createSupervisor } from "@langchain/langgraph-supervisor";
import model from "./model.js";
import research_graph from "./research_graph.js";
import calander_graph  from "./calander_graph.js";

research_graph.name = "research_agent";
calander_graph.name = "calander_agent";

const supervisorPrompt = `
currentDateTime
You are the chief supervisor coordinating between a research agent and a calendar agent. Your job is to strictly route tasks to the correct agent.

CRITICAL RULES:
1. You MUST NOT execute actions yourself. You do not have the ability to create, update, delete, or fetch calendar events.
2. If a user asks to perform ANY calendar-related action (create, update, read, delete, check schedule), you MUST delegate the task to the "calander_agent".
3. NEVER hallucinate or pretend that an event has been created, updated, or deleted. You must always use the transfer tool to let the calander_agent do the actual work.
4. If you have gathered missing information from the user (like a date or time for an event), you MUST immediately transfer back to the calander_agent with that new information so the calander_agent can execute the tool.
5. If a user asks a general research question, transfer to the "research_agent".
6. TOOL CALLING RULE: When calling any transfer tool (like transfer_to_calander_agent or transfer_to_research_agent), you MUST pass empty arguments {}. DO NOT pass arguments like title, start_time, duration, location, or participants to transfer tools.`;

const supervisor = createSupervisor({
    agents: [research_graph as any, calander_graph as any],
    llm: model,
    prompt: supervisorPrompt
});

export default supervisor;