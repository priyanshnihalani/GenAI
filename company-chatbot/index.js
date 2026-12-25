import { indexDocument } from "./prepare-inject.js";
import { config } from 'dotenv'
config()
const filePath = './PayNova.pdf';
try {
    const data = await indexDocument(filePath)
    console.log("Returned data length:", data?.length)
} catch (e) {
    console.error(e)
}
