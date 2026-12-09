export async function createScript() {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing");
  }

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "system",
            content: "You are a professional YouTube Shorts creator for VEXON GAMING."
          },
          {
            role: "user",
            content: "Create a funny 30-second Plants vs Zombies Rooftop Mission YouTube Shorts script in English. Include dialogue, funny action, sound effects, a catchy title, description and hashtags."
          }
        ],
        max_completion_tokens: 1200
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || "Groq API request failed");
  }

  return data.choices[0].message.content;
}
