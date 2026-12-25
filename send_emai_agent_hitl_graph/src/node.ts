import { AIMessage } from "langchain";
import model from "./model.js";
import StateAnnotation from "./state.js";
import sendMailTool from "./tools.js";
import { Command, interrupt } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";

export const sendEmailTool = new ToolNode([sendMailTool]);
export const draftEmail = async (state: typeof StateAnnotation.State) => {
    const response = await model.invoke([
        { role: "system", content: "You are an expert email writer. Draft an email based on the conversation." },
        ...state.messages
    ]);
    return {
        messages: [response],
    }
}

export const sendMail = async (state: typeof StateAnnotation.State) => {
    const confirmation = interrupt("Are you sure you want to send this email?")
    if (confirmation !== "yes") {
        return new Command({ 
            goto: "__end__",
            update: {
                messages: [new AIMessage("Alright, I have cancelled sending the email. Let me know if you need anything else!")]
            }
        })
    }
    const mailModel = model.bindTools([sendMailTool])
    const response = await mailModel.invoke([
        { role: "system", content: "send it " },
        ...state.messages
    ]);
    console.log("Model response tool calls:", response.tool_calls);

    return {
        messages: [response],
    }
}