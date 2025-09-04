import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

/**
 * Zero-shot prompting : 
 * it's a technique where a large language model (LLM) is given a task
 *  or question without any specific training examples, relying instead on its vast 
 * pre-trained knowledge to generate a relevant response
 */

const PROMPT = "Your name is kargil, you are a helpful assistant for coders, you will only answer the coding related questions, if the question is not related to coding you will politely refuse to answer it.";

  async function generateResponse(){
    let response;
    try{
      response = await openai.chat.completions.create({
        model: "gemini-2.0-flash",
        messages:[
          {
            role: "system", 
            content : PROMPT
          },
          {
            role: "user",
            content : "Write a javascript function to reverse a string"
          }
        ]
      })
      console.log('Ai response',response.choices[0]?.message);
    }catch(error){
        console.log("Got some error while generating response:", error);
    }
  }

  generateResponse();