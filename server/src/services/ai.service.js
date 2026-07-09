import OpenAI from "openai";

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateAI({ feature, prompt }) {
  if (!client) {
    return `Demo ${feature}: Rewrite with clear scope, action, metric, and business outcome. Example: Led a cross-functional initiative that improved ATS match quality by 31% while reducing review time by 42%.`;
  }
  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are an expert resume writer and ATS optimization specialist. Be concise, specific, and commercially polished." },
      { role: "user", content: `${feature}\n\n${prompt}` }
    ]
  });
  return response.choices[0]?.message?.content || "";
}
