import express from 'express'
import cors from 'cors';
import { google } from 'googleapis';
import 'dotenv/config'
import supervisor from './supervisor.js';
import { HumanMessage } from "@langchain/core/messages";
import { Command, MemorySaver } from "@langchain/langgraph";
const app = express();

app.use(cors());
app.use(express.json());

const oauthClient = new google.auth.OAuth2({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    redirectUri: process.env.GOOGLE_REDIRECT_URI!
});

app.get('/auth', (req, res) => {
    const link = oauthClient.generateAuthUrl({
        access_type: 'offline',
        prompt: 'consent',
        scope: ['https://www.googleapis.com/auth/calendar']
    });
    console.log(link);
    res.redirect(link);
});

app.get('/callback-personal-calander', async (req, res) => {
    const code = req.query.code as string;
    const { tokens } = await oauthClient.getToken(code);
    res.cookie('access_token', tokens.access_token);
    res.cookie('refresh_token', tokens.refresh_token);
    res.redirect("http://localhost:5173/personal-calendar");
});

const checkpointer = new MemorySaver();
const app_supervisor = supervisor.compile({ checkpointer });

app.post("/chat", async (req, res) => {
    try {
        const { message, decision, decisionMessage } = req.body;
        const config = { configurable: { thread_id: "1" } };

        if (!message && !decision) {
            return res.status(400).json({ error: "Message or decision is required" });
        }

        let result;

        if (decision) {
            console.log(`Resuming graph with decision: ${decision}`);
            const decisions = [{ type: decision }];
            if (decision === 'reject' && decisionMessage) {
                (decisions[0] as any).message = decisionMessage;
            }
            result = await app_supervisor.invoke(
                new Command({ 
                    resume: { decisions } 
                }),
                config
            );
        }
        else {
            console.log(`Received message: ${message}`);
            result = await app_supervisor.invoke(
                { messages: [new HumanMessage(message)] },
                config
            );
        }


        // const state = await app_supervisor.getState(result);
        console.log(result)
        // console.log("Current state.next:", state.next);
        // console.log("Current state tasks:", state.tasks);
        // const isPaused = state.next && state.next.length > 0;

        const isPaused = result.__interrupt__ && result.__interrupt__.length > 0;

        if (isPaused) {
            console.log("Graph is paused! Waiting for UI approval.");
            
            let pendingTools: any = [];
            const interruptReq = result.__interrupt__[0].value;
            if (interruptReq && interruptReq.actionRequests) {
                // Translate HITL actionRequests back to UI pending_tools format
                pendingTools = interruptReq.actionRequests;
            }

            return res.json({
                status: "waiting_for_approval",
                response: "I need your approval to proceed with this action.",
                pending_tools: pendingTools
            });
        }

        // 4. If not paused, return the final AI response
        const messages = result.messages;
        const lastMessage = messages[messages.length - 1];

        res.json({
            status: "success",
            response: lastMessage?.content || "No response generated."
        });

    } catch (error) {
        console.error("Error processing request:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})