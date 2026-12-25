import { tool } from "@langchain/core/tools";
import nodemailer from "nodemailer";
import { z } from "zod";

const sendMailTool = tool(async (query) => {
    try {
        const mailer = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        })
        await mailer.sendMail({
            from: process.env.SMTP_USER,
            to: query.to,
            subject: query.subject,
            text: query.text,
        })
        return "email sent";

    } catch (error: any) {
        return error.message;
    }
}, { 
    name: "sendMail", 
    description: "Send an email to a recipient.",
    schema: z.object({
        to: z.string().describe("The email address of the recipient"),
        subject: z.string().describe("The subject of the email"),
        text: z.string().describe("The body text of the email")
    })
})

export default sendMailTool