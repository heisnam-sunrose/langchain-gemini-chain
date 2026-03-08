import { config } from "dotenv";
config();


import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
// import { LLMChain } from "langchain/chains";
import { PromptTemplate } from "@langchain/core/prompts";

// 1. Set up the model
const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  maxOutputTokens: 2048,
  temperature: 0.9,
  apiKey: process.env.GOOGLE_GENAI_API_KEY
});


// 2. Create a prompt
const prompt = PromptTemplate.fromTemplate(
  "Explain the concept of {{question}} to a 5-year-old in simple terms."
);


// 3. Create the LLMChain
// const chain = new LLMChain({llm: model, prompt});
const chain = prompt.pipe(model);



// 4. Run the chain with a question
// const res = await chain.run({question: "Quantum computing"});

const result = await chain.invoke({
  question: "Machine Learning"
});

console.log("Gemini-2.5-flash response:\n", result);

