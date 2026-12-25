import { HumanMessage } from "@langchain/core/messages";
import { app } from "./graph.js";

const main = async () => {
    // 1. Initial Prompt on Main Branch -> Generates Draft 1
    const mainConfig = { configurable: { thread_id: "main_branch" } };

    await app.invoke({
        messages: [new HumanMessage("Write an email to team about tomorrow's meeting")],
    }, mainConfig);

    let state = await app.getState(mainConfig);
    console.log("Draft 1:\n", state.values);

    // 2. Say "No" on Main Branch -> Generates Draft 2
    await app.invoke({
        messages: [new HumanMessage("No, rewrite it to be very short and urgent")]
    }, mainConfig);

    state = await app.getState(mainConfig);
    console.log("Draft 2:\n", state.values);

    // 3. TIME TRAVEL: Dynamically grab Draft 1 Checkpoint from History & Fork New Branch

    const history = [];
    for await (const checkpoint of app.getStateHistory(mainConfig)) {
        console.log(checkpoint);
        history.push(checkpoint);
    }

    // Find the checkpoint corresponding to Draft 1
    const draft1Checkpoint = history.find(c => c.values?.messages?.length === 2) || history[history.length - 1];

    const forkConfig = { configurable: { thread_id: "fork_formal_branch" } };

    // Copy Draft 1 messages to the new branch + append the new instruction
    await app.updateState(
        forkConfig,
        {
            messages: [
                ...(draft1Checkpoint?.values.messages || []),
                new HumanMessage("Actually, rewrite Draft 1 to be extremely formal with bullet points")
            ],
        },
        "draft"
    );

    await app.invoke(null, forkConfig);

    const forkedState = await app.getState(forkConfig);
    console.log("Forked Branch Draft:\n", forkedState.values);

    // 4. Approve & Send Email on Forked Branch
    await app.invoke({
        messages: [new HumanMessage("send")]
    }, forkConfig);

    const finalState = await app.getState(forkConfig);
    console.log("Email Sent:", finalState.values);
};

main().catch(console.error);