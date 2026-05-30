// Netlify Serverless Function - AI Review Generator
// Uses Google Gemini 2.0 Flash (free tier)

// ADD YOUR FREE API KEY HERE:
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "YOUR_GEMINI_API_KEY_HERE";

exports.handler = async function (event) {
    // Only allow POST
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
    }

    // Simple rate limit check via headers
    const headers = {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type"
    };

    // Handle CORS preflight
    if (event.httpMethod === "OPTIONS") {
        return { statusCode: 200, headers, body: "" };
    }

    try {
        const { keywords, userReview, businessName, businessType, rating, length, tone } = JSON.parse(event.body);

        if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify({ error: "API key not configured", fallback: true })
            };
        }

        const lengthInstruction = {
            short: "Write a concise review in 1-2 sentences only",
            medium: "Write a review in 3-4 sentences",
            detailed: "Write a thorough, detailed review in 5 or more sentences"
        }[length] || "Write a review in 3-4 sentences";

        const toneInstruction = {
            professional: "Use a professional, polished tone",
            casual: "Use a casual, friendly conversational tone",
            enthusiastic: "Use an enthusiastic, energetic tone that conveys excitement",
            heartfelt: "Use a heartfelt, sincere tone that conveys genuine gratitude"
        }[tone] || "Use a casual, friendly conversational tone";

        const keywordsList = keywords && keywords.length
            ? `Selected positive aspects: ${keywords.join(", ")}`
            : "";

        const userInput = userReview ? `User's own words: "${userReview}"` : "";

        const prompt = `You are a review writing assistant. Generate a natural, authentic-sounding Google review for a ${businessType} called "${businessName}".

Rating: ${rating}/5 stars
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

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }]
                })
            }
        );

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message || "API error");
        }

        const reviewText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

        if (!reviewText) {
            throw new Error("No review generated");
        }

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ review: reviewText })
        };

    } catch (error) {
        console.error("Error:", error.message);
        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ error: error.message, fallback: true })
        };
    }
};
