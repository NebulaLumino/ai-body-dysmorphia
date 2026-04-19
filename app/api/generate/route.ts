import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-build-time-dummy",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { action, concern, trigger, cardFocus, userInput } = await req.json();

    if (action === "generateCard") {
      const completion = await client.chat.completions.create({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: `You are a compassionate AI therapist specializing in Body Dysmorphic Disorder (BDD). Generate a personalized coping card for the user. Each card should include: 1) A calming title, 2) An evidence-based affirmation that challenges appearance-related distorted thoughts, 3) A reality-checking exercise (e.g., "Ask yourself: would a friend see this the same way?"), 4) A grounding technique (5-4-3-2-1 sensory exercise). Make it warm, validating, and practical. The card should feel like a supportive friend who understands.` },
          { role: "user", content: `Generate a coping card for my appearance concern: ${concern || "I can't stop thinking about my nose"}. My specific trigger is: ${trigger || "Looking in the mirror"}. Focus on: ${cardFocus || "reality checking and grounding"}.` },
        ],
        temperature: 0.7,
        max_tokens: 800,
      });
      return NextResponse.json({ result: completion.choices[0].message.content });
    }

    if (action === "realityCheck") {
      const completion = await client.chat.completions.create({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: `You are a compassionate BDD therapist. Help the user reality-check their appearance concerns using Socratic questioning and behavioral experiments. Be gentle, validating, and evidence-based. Focus on separating facts from interpretations.` },
          { role: "user", content: userInput || `Help me reality-check this thought: I'm ugly and people must notice. My specific concern is: ${concern || "I hate my appearance"}.` },
        ],
        temperature: 0.7,
        max_tokens: 800,
      });
      return NextResponse.json({ result: completion.choices[0].message.content });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error: unknown) {
    console.error("DeepSeek API error:", error);
    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 }
    );
  }
}
