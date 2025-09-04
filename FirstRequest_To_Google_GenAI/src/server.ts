import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';

dotenv.config();

type apiKey = string;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY as apiKey
});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "write a poem on node js, event loop, callstack and promises",
  });
  console.log(response.text);
}

main();