import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  generateFallbackReview,
  ReviewLength,
  ReviewTone,
} from "@/lib/fallback-review";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  // Rate limiting
  const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
  const { allowed } = rateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  try {
    const {
      keywords,
      userReview,
      businessName,
      businessType,
      rating,
      length = "medium",
      tone = "casual",
    } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // No API key configured, use fallback
      const review = generateFallbackReview({
        businessName,
        businessType,
        rating,
        keywords: keywords || [],
        userReview,
        length: length as ReviewLength,
        tone: tone as ReviewTone,
      });
      return NextResponse.json({ review, fallback: true });
    }

    const lengthInstruction = getLengthInstruction(length);
    const toneInstruction = getToneInstruction(tone);

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const keywordsList = keywords?.length
      ? `Selected positive aspects: ${keywords.join(", ")}`
      : "";

    const userInput = userReview
      ? `User's own words: "${userReview}"`
      : "";

    const ratingContext = rating
      ? `Rating: ${rating}/5 stars`
      : "";

    const prompt = `You are a review writing assistant. Generate a natural, authentic-sounding Google review for a ${businessType} called "${businessName}".

${ratingContext}
${keywordsList}
${userInput}

Instructions:
- ${lengthInstruction}
- ${toneInstruction}
- Incorporate the selected keywords naturally without listing them
- If user provided their own words, expand and polish them while keeping the original sentiment
- Match the tone to the rating (${rating}/5)
- Do NOT use overly promotional language or sound like marketing copy
- Do NOT use hashtags or emojis
- Make it sound like a real person wrote it

Generate ONLY the review text, nothing else.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ review: text.trim() });
  } catch (error: unknown) {
    console.error("Error refining review:", error);

    // Fallback: generate a template-based review when the API fails
    try {
      const body = await request.clone().json();
      const {
        keywords = [],
        userReview,
        businessName,
        businessType,
        rating,
        length = "medium",
        tone = "casual",
      } = body;

      const review = generateFallbackReview({
        businessName,
        businessType,
        rating,
        keywords,
        userReview,
        length: length as ReviewLength,
        tone: tone as ReviewTone,
      });

      return NextResponse.json({ review, fallback: true });
    } catch {
      // If even fallback fails, return a generic error
      const message =
        error instanceof Error ? error.message : "Failed to generate review";
      return NextResponse.json({ error: message }, { status: 500 });
    }
  }
}

function getLengthInstruction(length: string): string {
  switch (length) {
    case "short":
      return "Write a concise review in 1-2 sentences only";
    case "detailed":
      return "Write a thorough, detailed review in 5 or more sentences";
    case "medium":
    default:
      return "Write a review in 3-4 sentences";
  }
}

function getToneInstruction(tone: string): string {
  switch (tone) {
    case "professional":
      return "Use a professional, polished tone suitable for a business context";
    case "enthusiastic":
      return "Use an enthusiastic, energetic tone that conveys excitement";
    case "heartfelt":
      return "Use a heartfelt, sincere tone that conveys genuine gratitude and warmth";
    case "casual":
    default:
      return "Use a casual, friendly conversational tone";
  }
}
