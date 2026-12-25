import nodemailer from "nodemailer";
import { type TimeTravelState} from "./state.js";
import 'dotenv/config'
import { chatModel } from "./model.js";
import { AIMessage } from "@langchain/core/messages";

export const sendEmail = async (state: typeof TimeTravelState.State) => {
    try {
        const lastAiMsg = [...state.messages].reverse().find(m => m._getType() === "ai" || m.constructor.name === "AIMessage");
        const emailContent = (lastAiMsg?.content as string) || "No draft content found.";

        const mailer = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
        await mailer.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_RECIPIENT,
            subject: "Time Travel Email",
            text: emailContent,
        });
        return {
            messages: [new AIMessage({ content: 'Email sent successfully' })]
        };
    } catch (error) {
        console.error("Error sending email:", error);
        return {
            messages: [new AIMessage({ content: 'Failed to send email' })]
        };
    }
};

export const draftEmail = async (state: typeof TimeTravelState.State) => {
    const response = await chatModel.invoke([
        {
            role: "system",
            content: "You are a helpful assistant. Write a clear and professional email based on the user request.",
        },
        ...state.messages
    ]);
    return {
        messages: [new AIMessage({content: response.content})], 
    };
};