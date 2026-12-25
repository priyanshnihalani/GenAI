import { graph } from './graph.js'
import 'dotenv/config'


const app = graph.compile();
const result = await app.invoke({
    messages: [{ role: "human", content: "Write a post explaining Docker containers to a junior developer who only knows local development" }]
});
console.log('Generated Post: ' + result.messages.at(-2)?.content)