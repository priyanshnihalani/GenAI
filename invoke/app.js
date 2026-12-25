import Groq from "groq-sdk";
import Instructor from "@instructor-ai/instructor";
import { z } from "zod";
import { configDotenv } from "dotenv";

configDotenv();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const client = Instructor({
    client: groq,
    mode: "FUNCTIONS"
});

const ScoreSchema = z.object({
    overallScore: z.number().int().min(1).max(10),
    strengths: z.number().int().min(1).max(10),
    weaknesses: z.number().int().min(1).max(10),
    pass: z.enum(["yes", "no"]),
});

async function main() {
    const completion = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        temperature: 1,
        
        messages: [
            {
                role: "system",
                content:
                    `You're Interview grader assistant, your task is to generate candidate interview score. Output must be in following JSON structure: 
          {
            "overallScore": number between 1 to 10,
            "strengths": number between 1 to 10,
            "weaknesses": number between 1 to 10,
            "pass": "yes" or "no"
          }
          `,
            },
            {
                role: "user",
                content:
                    `Q1: Tell me about yourself.
A1: I am a Full Stack Developer specializing in the MERN and PERN stack. I have experience building scalable web applications, REST APIs, authentication systems, and PostgreSQL databases. Recently I've also been learning Generative AI and building multi-agent AI systems.

Q2: What are your strengths and weaknesses?
A2: My strengths are problem-solving, quick learning, and writing clean code. One weakness is that I sometimes spend too much time optimizing solutions, but I've been improving by prioritizing working solutions first.

Q3: Why do you want to work here?
A3: Your company focuses on building scalable software products, which aligns perfectly with my interests. I believe I can contribute while learning from experienced engineers.`,
            },
        ],

        response_model: {
            schema: ScoreSchema,
            name: "Interview-Score",
        },
    });

}

main();