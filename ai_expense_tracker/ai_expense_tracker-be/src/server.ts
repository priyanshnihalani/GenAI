import express from 'express'
import cors from 'cors'
import { main } from './index.js'

const app = express()
app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
    res.send({ message: "success" })
})

app.post('/chat', async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')
    res.flushHeaders()
    const message = req.body?.message || ""
    console.log("message:", message)

    // We create a unique ID for this specific AI response bubble
    const messageId = Date.now().toString()

    try {
        await main(message, (chunkData) => {
            const messageObj = {
                id: messageId,
                role: "assistant",
                content: chunkData.content || "", // LLM streaming chunk
                ui: chunkData.ui, // intercepted tool data
                timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                })
            };

            // fetchEventSource requires EXACT formatting:
            res.write(`id: ${messageId}\n`);
            res.write(`event: message\n`);
            res.write(`data: ${JSON.stringify(messageObj)}\n\n`);
        })
    } catch (err) {
        console.error("Error running LLM stream:", err)
    } finally {
        res.end() // Close the connection when the LLM is done streaming!
    }

})

app.listen(3000, () => {
    console.log('Server started on port 3000')
})
