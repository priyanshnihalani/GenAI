import 'dotenv/config';
import Groq from 'groq-sdk';
import readlineSync from 'readline-sync'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
const expenseDB = [
    { title: "Electricity bill", amount: 1850, date: "2026-09-10T14:30:00.000Z" },
    { title: "Mobile recharge", amount: 699, date: "2026-09-13T10:15:00.000Z" },
    { title: "Grocery shopping", amount: 1000, date: "2026-09-14T16:00:00.000Z" },
    { title: "Dinner with friends", amount: 1200, date: "2026-09-14T20:30:00.000Z" },
    { title: "Morning coffee", amount: 150, date: "2026-09-15T08:30:00.000Z" }
];

async function main() {
    const today = new Date().toISOString();

    let tool_result = "";
    const messages = [
        {
            role: 'system',
            content: 'You are Josh a personal finance assistant, your task is to assist user with expenses, balances and financial planning.'
        }
    ]

    console.log("------------------------------------------------------------------");
    console.log("Josh: Hi! I am Josh, your personal finance assistant.");
    console.log("      How can I help you today? (Type 'exit' to quit)");
    console.log("------------------------------------------------------------------\n");

    while (true) {
        const userInput = readlineSync.question('\nUser: ')
        if (userInput.trim().toLowerCase() === 'exit' || userInput.trim().toLowerCase() === 'quit' || userInput.trim().toLowerCase() === 'bye') {
            console.log('Josh: Goodbye! Have a great day!');
            break;
        }
        if (!userInput.trim()) continue;

        messages.push({ role: 'user', content: userInput });

        while (true) {
            const completion = await groq.chat.completions.create({
                messages,
                model: process.env.GROQ_MODEL,
                tools: [
                    {
                        type: 'function',
                        function: {
                            name: 'getTotalExpense',
                            description: `Get total expense From Date to To Date if not provided keep current date as from date and to date which is ${today}`,
                            parameters: {
                                type: 'object',
                                properties: {
                                    from: {
                                        type: 'string',
                                        description: 'From Date to get the expense.'
                                    },
                                    to: {
                                        type: 'string',
                                        description: 'To Date to get the expense.'
                                    }
                                }
                            }
                        },
                    },
                    {
                        type: 'function',
                        function: {
                            name: 'addExpense',
                            description: `Add the expense amount based on date provided if not provided keep date as ${today}`,
                            parameters: {
                                type: 'object',
                                properties: {
                                    title: {
                                        type: 'string',
                                        description: 'title of the expense'
                                    },
                                    amount: {
                                        type: 'string',
                                        description: 'amount of the expense.'
                                    },
                                    date: {
                                        type: 'string',
                                        description: 'date of  the expense when expense occur.'
                                    }
                                }
                            }
                        },
                    }
                ],
                max_tokens: 900
            })
            const assistantMessage = completion.choices[0].message;
            const tool_calls = assistantMessage.tool_calls;

            messages.push(assistantMessage)

            if (!tool_calls) {
                console.log(`Assistant: ${assistantMessage.content}`);
                break;
            }


            for (let tool of tool_calls) {
                const functionName = tool.function.name;
                const functionArgs = tool.function.arguments;

                if (functionName == 'getTotalExpense') {
                    tool_result = getTotalExpense(JSON.parse(functionArgs))
                    messages.push
                        ({
                            role: 'tool',
                            content: tool_result,
                            tool_call_id: tool.id
                        })

                }
                if (functionName == 'addExpense') {
                    tool_result = addExpense(JSON.parse(functionArgs));
                    messages.push
                        ({
                            role: 'tool',
                            content: tool_result,
                            tool_call_id: tool.id
                        })
                }
            }
        }

    }
}
main()

function getTotalExpense({ from, to }) {
    const fromDate = from ? new Date(from) : new Date(0);
    const toDate = to ? new Date(to) : from ? new Date(from) : new Date();

    const expenses = expenseDB.filter((item) => {
        const itemDate = new Date(item?.date);
        return itemDate >= fromDate && itemDate <= toDate;
    })
    if (expenses.length === 0) {
        return `No expenses found between ${fromDate.toDateString()} and ${toDate.toDateString()}`
    }

    return JSON.stringify(expenses);
}

function addExpense({ title, amount, date = new Date().toISOString('T') }) {
    expenseDB.push({ title, amount, date });
    return `Success: Added expense of ₹ ${amount} for date ${date} for purchasing ${title}. Total expenses stored: ${expenseDB.length}`;
}