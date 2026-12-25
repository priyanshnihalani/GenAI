import express from 'express'
import chatBot from './chatBot.js'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors('*'))
app.get('/', (req, res) => {
    res.send("Welcome to the ChatDPT Server")
})

app.post('/chat', async (req, res) => {
    const { message, threadId } = req.body

    if (!message || !message.trim() || !threadId || !threadId.trim()) {
        return res.status(400).json({
            message: "Please provide a message and threadId"
        })
    }
    const result = await chatBot(message, threadId)

    if (result.maxCalls) {
        return res.status(400).json({
            message: result.message,
            maxCalls: result.maxCalls,
        })
    }
    
    res.json({
        message: result,
    })
})

app.listen(3000, () => {
    console.log("server is running on port 3000")
})