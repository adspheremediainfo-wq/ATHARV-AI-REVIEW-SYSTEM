export type ReviewLength = "short" | "medium" | "detailed";
export type ReviewTone = "professional" | "casual" | "enthusiastic" | "heartfelt";

interface FallbackOptions {
  businessName: string;
  businessType: string;
  rating: number;
  keywords: string[];
  userReview?: string;
  length: ReviewLength;
  tone: ReviewTone;
}

const toneIntros: Record<ReviewTone, string[]> = {
  professional: [
    "I recently visited {business} and was impressed with the experience.",
    "I had the opportunity to visit {business} and found it to be excellent.",
    "My visit to {business} exceeded expectations in several ways.",
  ],
  casual: [
    "Just went to {business} and had a great time!",
    "Stopped by {business} the other day and really enjoyed it.",
    "Had a solid experience at {business} recently.",
  ],
  enthusiastic: [
    "Absolutely loved my experience at {business}!",
    "What an amazing visit to {business}!",
    "I cannot say enough good things about {business}!",
  ],
  heartfelt: [
    "I am truly grateful for my experience at {business}.",
    "From the bottom of my heart, {business} made my day special.",
    "I felt genuinely cared for during my visit to {business}.",
  ],
};

const toneKeywordPhrases: Record<ReviewTone, string[]> = {
  professional: [
    "The {keyword} was particularly noteworthy.",
    "I appreciated the {keyword}.",
    "The {keyword} stood out as exceptional.",
    "Their {keyword} is commendable.",
  ],
  casual: [
    "The {keyword} was really nice.",
    "Gotta say, the {keyword} was on point.",
    "Loved the {keyword}.",
    "The {keyword} was great.",
  ],
  enthusiastic: [
    "The {keyword} was absolutely incredible!",
    "I was blown away by the {keyword}!",
    "The {keyword} was top-notch!",
    "Seriously, the {keyword} was next level!",
  ],
  heartfelt: [
    "The {keyword} truly touched my heart.",
    "I was moved by the {keyword}.",
    "The {keyword} made all the difference.",
    "Their {keyword} showed genuine care.",
  ],
};

const toneClosings: Record<ReviewTone, string[]> = {
  professional: [
    "I would recommend {business} without hesitation.",
    "I look forward to returning to {business}.",
    "A highly recommended establishment.",
  ],
  casual: [
    "Would definitely go back to {business}.",
    "Highly recommend checking out {business}.",
    "Will be coming back for sure.",
  ],
  enthusiastic: [
    "I absolutely cannot wait to go back to {business}!",
    "Everyone needs to experience {business}!",
    "Already planning my next visit!",
  ],
  heartfelt: [
    "Thank you, {business}, for such a wonderful experience.",
    "I will always remember my experience at {business}.",
    "Grateful to have found {business}.",
  ],
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function fillTemplate(template: string, vars: Record<string, string>): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replace(`{${key}}`, value);
  }
  return result;
}

export function generateFallbackReview(options: FallbackOptions): string {
  const { businessName, keywords, userReview, length, tone } = options;

  const sentences: string[] = [];

  // Intro
  const intro = fillTemplate(pickRandom(toneIntros[tone]), { business: businessName });
  sentences.push(intro);

  // User review incorporation
  if (userReview && userReview.trim()) {
    sentences.push(userReview.trim());
  }

  // Keyword sentences
  const keywordsToUse = keywords.slice(0, getKeywordCount(length));
  for (const keyword of keywordsToUse) {
    const phrase = fillTemplate(pickRandom(toneKeywordPhrases[tone]), {
      keyword: keyword.toLowerCase(),
    });
    sentences.push(phrase);
  }

  // Closing
  const closing = fillTemplate(pickRandom(toneClosings[tone]), { business: businessName });
  sentences.push(closing);

  // Trim to desired length
  const targetSentences = getTargetSentenceCount(length);
  const trimmed = sentences.slice(0, targetSentences);

  return trimmed.join(" ");
}

function getKeywordCount(length: ReviewLength): number {
  switch (length) {
    case "short":
      return 1;
    case "medium":
      return 2;
    case "detailed":
      return 4;
  }
}

function getTargetSentenceCount(length: ReviewLength): number {
  switch (length) {
    case "short":
      return 2;
    case "medium":
      return 4;
    case "detailed":
      return 6;
  }
}
