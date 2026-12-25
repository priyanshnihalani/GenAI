import z from "zod";

export const ExpenseTableSchema = z.object({
    id: z.number(),
    title: z.string(),
    amount: z.number(),
    date: z.string(),
    category: z.string(),
    description: z.string()
})


export interface ExpenseTable {
    id: number,
    title: string,
    amount: number,
    date: string,
    category: string,
    description: string
}

export interface AddExpense extends Omit<ExpenseTable, 'id'> { }

