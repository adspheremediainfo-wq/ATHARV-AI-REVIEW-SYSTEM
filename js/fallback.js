// Fallback review generation when API is unavailable

const TONE_INTROS = {
    professional: [
        "I recently visited {business} and was impressed with the experience.",
        "My visit to {business} exceeded expectations in several ways.",
        "I had the opportunity to visit {business} and found it to be excellent."
    ],
    casual: [
        "Just went to {business} and had a great time!",
        "Stopped by {business} the other day and really enjoyed it.",
        "Had a solid experience at {business} recently."
    ],
    enthusiastic: [
        "Absolutely loved my experience at {business}!",
        "What an amazing visit to {business}!",
        "I cannot say enough good things about {business}!"
    ],
    heartfelt: [
        "I am truly grateful for my experience at {business}.",
        "From the bottom of my heart, {business} made my day special.",
        "I felt genuinely cared for during my visit to {business}."
    ]
};

const TONE_KEYWORD_PHRASES = {
    professional: [
        "The {keyword} was particularly noteworthy.",
        "I appreciated the {keyword}.",
        "Their {keyword} is commendable."
    ],
    casual: [
        "The {keyword} was really nice.",
        "Loved the {keyword}.",
        "The {keyword} was great."
    ],
    enthusiastic: [
        "The {keyword} was absolutely incredible!",
        "I was blown away by the {keyword}!",
        "The {keyword} was top-notch!"
    ],
    heartfelt: [
        "The {keyword} truly touched my heart.",
        "The {keyword} made all the difference.",
        "Their {keyword} showed genuine care."
    ]
};

const TONE_CLOSINGS = {
    professional: [
        "I would recommend {business} without hesitation.",
        "I look forward to returning to {business}.",
        "A highly recommended establishment."
    ],
    casual: [
        "Would definitely go back to {business}.",
        "Highly recommend checking out {business}.",
        "Will be coming back for sure."
    ],
    enthusiastic: [
        "I absolutely cannot wait to go back to {business}!",
        "Everyone needs to experience {business}!",
        "Already planning my next visit!"
    ],
    heartfelt: [
        "Thank you, {business}, for such a wonderful experience.",
        "I will always remember my experience at {business}.",
        "Grateful to have found {business}."
    ]
};

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function fillTemplate(template, vars) {
    let result = template;
    for (const [key, value] of Object.entries(vars)) {
        result = result.replace(`{${key}}`, value);
    }
    return result;
}

function generateFallbackReview({ businessName, keywords, userReview, length, tone }) {
    const sentences = [];

    // Intro
    sentences.push(fillTemplate(pickRandom(TONE_INTROS[tone]), { business: businessName }));

    // User review
    if (userReview && userReview.trim()) {
        sentences.push(userReview.trim());
    }

    // Keyword sentences
    const keywordCount = length === "short" ? 1 : length === "medium" ? 2 : 4;
    const keywordsToUse = keywords.slice(0, keywordCount);
    for (const keyword of keywordsToUse) {
        sentences.push(fillTemplate(pickRandom(TONE_KEYWORD_PHRASES[tone]), { keyword: keyword.toLowerCase() }));
    }

    // Closing
    sentences.push(fillTemplate(pickRandom(TONE_CLOSINGS[tone]), { business: businessName }));

    // Trim to length
    const targetCount = length === "short" ? 2 : length === "medium" ? 4 : 6;
    return sentences.slice(0, targetCount).join(" ");
}
