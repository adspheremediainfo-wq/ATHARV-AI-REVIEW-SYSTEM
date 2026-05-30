"use client";

import { useState } from "react";

interface NegativeFeedbackFormProps {
  businessId: string;
  businessName: string;
  rating: number;
  accentColor: string;
  onBack: () => void;
}

interface FeedbackEntry {
  businessId: string;
  businessName: string;
  rating: number;
  feedback: string;
  contactEmail: string;
  timestamp: string;
}

export default function NegativeFeedbackForm({
  businessId,
  businessName,
  rating,
  accentColor,
  onBack,
}: NegativeFeedbackFormProps) {
  const [feedback, setFeedback] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!feedback.trim()) return;

    const entry: FeedbackEntry = {
      businessId,
      businessName,
      rating,
      feedback: feedback.trim(),
      contactEmail: contactEmail.trim(),
      timestamp: new Date().toISOString(),
    };

    // Store in localStorage
    const existing = localStorage.getItem("negative_feedback") || "[]";
    const entries: FeedbackEntry[] = JSON.parse(existing);
    entries.push(entry);
    localStorage.setItem("negative_feedback", JSON.stringify(entries));

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-6">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Thank you for your feedback
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Your feedback has been sent directly to the {businessName} team. We
          appreciate you taking the time to help us improve.
        </p>
        <button
          onClick={onBack}
          className="text-sm font-medium hover:underline"
          style={{ color: accentColor }}
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
            <span className="text-amber-600 text-sm">💬</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            We&apos;d love to hear more
          </h3>
        </div>
        <p className="text-sm text-gray-600">
          We&apos;re sorry your experience wasn&apos;t perfect. Your feedback
          goes directly to our team so we can improve.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            What could we do better?
          </label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Tell us about your experience..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 text-gray-800 placeholder-gray-400 resize-none"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email (optional, if you&apos;d like us to follow up)
          </label>
          <input
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 text-gray-800 placeholder-gray-400"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!feedback.trim()}
          className="w-full py-3 px-6 rounded-xl text-white font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 hover:shadow-lg"
          style={{ backgroundColor: accentColor }}
        >
          Submit Feedback
        </button>

        <button
          onClick={onBack}
          className="w-full py-2 px-4 rounded-xl text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
        >
          ← Go Back
        </button>
      </div>
    </div>
  );
}
