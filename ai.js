import Anthropic from "@anthropic-ai/sdk";
import dotenv from "dotenv";

dotenv.config();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

export async function createScript() {
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 1000,
    messages: [
      {
        role: "user",
        content: "Create a funny 30-second Plants vs Zombies gaming YouTube Shorts script in English. Include dialogue, funny action and sound effects."
      }
    ]
  });

  return response.content
    .filter(item => item.type === "text")
    .map(item => item.text)
    .join("\n");
}
