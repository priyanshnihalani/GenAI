import { tool } from "@langchain/core/tools";
import type { DatabaseSync } from "node:sqlite";
import z from "zod";
import { initDB } from "./db.js";
import { Command, interrupt } from "@langchain/langgraph";
import { AIMessage } from "langchain";

export const initDBTools = (database: DatabaseSync) => {

    const getExpenses = tool(async ({ input }: { input: string }, config) => {
        const dbRes = database.prepare(input).all();
        return JSON.stringify(dbRes);
    }, {
        name: "getExpenses",
        description: "Execute an SQL SELECT query to retrieve expenses.",
        schema: z.object({
            input: z.string().describe("The SQL SELECT query string to execute")
        })
    })

    const addExpense = tool(async ({ input }: { input: string }) => {
        console.log(input)
        const dbRes = database.prepare(input).run();
        return JSON.stringify(dbRes);
    }, {
        name: "addExpense",
        description: "Execute an SQL INSERT query to add an expense.",
        schema: z.object({
            input: z.string().describe("The SQL INSERT query string to execute")
        })
    })

    const updateExpense = tool(async ({ input }: { input: string }) => {
        const confirmation = interrupt("Do you really want to update the record?");
        if (confirmation !== "yes") {
            return "USER CANCELLED THE ACTION. Do not update the record. Tell the user the update was cancelled.";
        }
        
        const dbRes = database.prepare(input).run();
        return JSON.stringify(dbRes);
    }, {
        name: "updateExpense",
        description: "Execute an SQL UPDATE query to update expenses.",
        schema: z.object({
            input: z.string().describe("The SQL UPDATE query string to execute")
        })
    })

    const deleteExpense = tool(async ({ input }: { input: string }) => {
        const confirmation = interrupt("Do you really want to delete the record?");
        if (confirmation !== "yes") {
            return "USER CANCELLED THE ACTION. Do not delete the record. Tell the user the deletion was cancelled.";
        }

        const dbRes = database.prepare(input).run();
        return JSON.stringify(dbRes);
    }, {
        name: "deleteExpense",
        description: "Execute an SQL DELETE query to remove expenses.",
        schema: z.object({
            input: z.string().describe("The SQL DELETE query string to execute")
        })
    })

    const generateChart = tool(async ({ input, chartType }: { input: string, chartType: string }) => {
        const dbRes = database.prepare(input).all();
        return JSON.stringify({
            type: chartType,
            data: dbRes
        });
    }, {
        name: "generateChart",
        description: "Execute an SQL SELECT query to retrieve data for generating a chart.",
        schema: z.object({
            input: z.string().describe("The SQL SELECT query string to execute. IMPORTANT: The query MUST rename columns to return exactly two columns: 'name' (for labels like dates/categories) and 'value' (for numerical amounts)."),
            chartType: z.enum(['bar', 'pie', 'line', 'area']).describe("The type of chart to generate.")
        })
    })

    return [getExpenses, addExpense, updateExpense, deleteExpense, generateChart]
}

const database = await initDB('./expense.db');
export const tools = initDBTools(database);