import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { age, category, topic, apiKey } = await request.json();

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key is required" },
        { status: 400 }
      );
    }

    const topicText = topic || category;

    const prompt = `Generate 5 educational STEM quiz questions for a ${age}-year-old child about ${topicText} (category: ${category}).

Each question should be:
- Age-appropriate and engaging
- Based on real, current science facts
- Include a fun fact kids would love

Return ONLY a valid JSON array:
[{
  "question": "question text",
  "options": ["option1", "option2", "option3", "option4"],
  "correctAnswer": "the correct option exactly as written in options",
  "explanation": "child-friendly explanation of the answer",
  "funFact": "an amazing related fact"
}]`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are a friendly children's STEM education expert. Generate fun, engaging, age-appropriate quiz questions based on real science. Return ONLY valid JSON with no markdown formatting.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.8,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: errData.error?.message || `OpenAI API error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return NextResponse.json(
        { error: "Failed to parse AI response" },
        { status: 500 }
      );
    }

    const questions = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ questions });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
