// Review page logic
let currentRating = 5;
let selectedKeywords = [];
let currentLength = "medium";
let currentTone = "casual";
let generatedReview = "";
let isFallback = false;

function initReviewPage(business) {
    // Set CSS variable
    document.documentElement.style.setProperty('--accent', business.theme.primaryColor);
    document.documentElement.style.setProperty('--accent-rgb', hexToRgb(business.theme.primaryColor));

    // Set background
    const page = document.querySelector('.review-page');
    page.style.background = `linear-gradient(135deg, ${business.theme.bgGradientFrom}, ${business.theme.bgGradientTo})`;

    // Set header
    document.querySelector('.logo').style.background = business.theme.primaryColor;
    document.querySelector('.logo').textContent = business.name.charAt(0);

    const titleColor = isLightColor(business.theme.bgGradientFrom) ? business.theme.primaryColor : '#ffffff';
    document.querySelector('.review-header h1').style.color = titleColor;
    document.querySelector('.review-header .desc').style.color = business.theme.textColor;
    document.querySelector('.review-header .tagline').style.color = business.theme.textColor;

    // Render stars
    renderStars(business);

    // Render keywords
    renderKeywords(business);

    // Set button color
    document.querySelectorAll('.btn-generate, .btn-copy').forEach(btn => {
        btn.style.background = business.theme.primaryColor;
    });
}

function renderStars(business) {
    const container = document.getElementById('stars');
    container.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        const btn = document.createElement('button');
        btn.className = `star-btn ${i <= currentRating ? 'active' : ''}`;
        btn.textContent = '\u2605';
        btn.onclick = () => {
            currentRating = i;
            renderStars(business);
        };
        container.appendChild(btn);
    }
    const count = document.createElement('span');
    count.className = 'star-count';
    count.textContent = `${currentRating}/5`;
    container.appendChild(count);
}

function renderKeywords(business) {
    const container = document.getElementById('keywords');
    container.innerHTML = '';
    business.keywords.forEach(keyword => {
        const btn = document.createElement('button');
        btn.className = `keyword-btn ${selectedKeywords.includes(keyword) ? 'selected' : ''}`;
        btn.textContent = selectedKeywords.includes(keyword) ? `\u2713 ${keyword}` : keyword;
        btn.onclick = () => {
            if (selectedKeywords.includes(keyword)) {
                selectedKeywords = selectedKeywords.filter(k => k !== keyword);
            } else {
                selectedKeywords.push(keyword);
            }
            renderKeywords(business);
        };
        container.appendChild(btn);
    });
}

function selectLength(length) {
    currentLength = length;
    document.querySelectorAll('.length-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.value === length);
    });
}

function selectTone(tone) {
    currentTone = tone;
    document.querySelectorAll('.tone-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.value === tone);
    });
}

async function handleContinue(business) {
    const userReview = document.getElementById('userReview').value;

    if (selectedKeywords.length === 0 && !userReview.trim()) return;

    if (currentRating <= 3) {
        showNegativeFeedback(business);
        return;
    }

    await generateReview(business);
}

async function generateReview(business) {
    const userReview = document.getElementById('userReview').value;
    const btn = document.getElementById('btnContinue');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> AI is crafting your review...';
    isFallback = false;

    try {
        const response = await fetch('/.netlify/functions/refine-review', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                keywords: selectedKeywords,
                userReview,
                businessName: business.name,
                businessType: business.type,
                rating: currentRating,
                length: currentLength,
                tone: currentTone
            })
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error);
        }

        generatedReview = data.review;
        if (data.fallback) isFallback = true;
    } catch (err) {
        // Use local fallback
        generatedReview = generateFallbackReview({
            businessName: business.name,
            keywords: selectedKeywords,
            userReview,
            length: currentLength,
            tone: currentTone
        });
        isFallback = true;
    }

    btn.disabled = false;
    btn.innerHTML = '\u2728 Generate Review';
    showReviewResult(business);
}

function showReviewResult(business) {
    document.getElementById('stepKeywords').classList.add('hidden');
    document.getElementById('stepResult').classList.remove('hidden');
    document.getElementById('generatedText').textContent = generatedReview;

    if (isFallback) {
        document.getElementById('fallbackNotice').classList.remove('hidden');
    } else {
        document.getElementById('fallbackNotice').classList.add('hidden');
    }

    // Show/hide Google link based on rating
    if (currentRating >= 4) {
        document.getElementById('googleLink').classList.remove('hidden');
        document.getElementById('googleLink').href = business.googleReviewLink;
        document.getElementById('instructions').classList.remove('hidden');
    } else {
        document.getElementById('googleLink').classList.add('hidden');
        document.getElementById('instructions').classList.add('hidden');
    }
}

function copyReview() {
    const btn = document.getElementById('btnCopy');
    navigator.clipboard.writeText(generatedReview).then(() => {
        btn.classList.add('copied');
        btn.innerHTML = '\u2713 Copied to Clipboard!';
        setTimeout(() => {
            btn.classList.remove('copied');
            btn.innerHTML = '\u{1F4CB} Copy Review to Clipboard';
        }, 2000);
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = generatedReview;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        btn.classList.add('copied');
        btn.innerHTML = '\u2713 Copied!';
        setTimeout(() => {
            btn.classList.remove('copied');
            btn.innerHTML = '\u{1F4CB} Copy Review to Clipboard';
        }, 2000);
    });
}

function regenerateReview(business) {
    generateReview(business);
}

function goBackToKeywords() {
    document.getElementById('stepKeywords').classList.remove('hidden');
    document.getElementById('stepResult').classList.add('hidden');
    document.getElementById('stepFeedback').classList.add('hidden');
}

function showNegativeFeedback(business) {
    document.getElementById('stepKeywords').classList.add('hidden');
    document.getElementById('stepFeedback').classList.remove('hidden');
}

function submitFeedback(business) {
    const feedback = document.getElementById('feedbackText').value;
    const email = document.getElementById('feedbackEmail').value;

    if (!feedback.trim()) return;

    // Save to localStorage
    const entry = {
        businessId: business.id,
        businessName: business.name,
        rating: currentRating,
        feedback: feedback.trim(),
        email: email.trim(),
        timestamp: new Date().toISOString()
    };

    const existing = JSON.parse(localStorage.getItem('negative_feedback') || '[]');
    existing.push(entry);
    localStorage.setItem('negative_feedback', JSON.stringify(existing));

    // Show success
    document.getElementById('feedbackForm').classList.add('hidden');
    document.getElementById('feedbackSuccess').classList.remove('hidden');
}

// Helpers
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '59, 130, 246';
}

function isLightColor(hex) {
    const rgb = hexToRgb(hex).split(',').map(Number);
    const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
    return brightness > 128;
}
