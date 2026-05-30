"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { businesses, Business } from "@/config/businesses";
import StarRating from "@/components/StarRating";
import KeywordSelector from "@/components/KeywordSelector";
import ReviewGenerator from "@/components/ReviewGenerator";
import ToneSelector from "@/components/ToneSelector";
import NegativeFeedbackForm from "@/components/NegativeFeedbackForm";
import { ReviewLength, ReviewTone } from "@/lib/fallback-review";

export default function ReviewPage() {
  const params = useParams();
  const businessId = params.businessId as string;
  const [business, setBusiness] = useState<Business | null>(null);
  const [step, setStep] = useState<"keywords" | "generate" | "copy" | "negative-feedback">(
    "keywords"
  );
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [userReview, setUserReview] = useState("");
  const [rating, setRating] = useState(5);
  const [generatedReview, setGeneratedReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reviewLength, setReviewLength] = useState<ReviewLength>("medium");
  const [reviewTone, setReviewTone] = useState<ReviewTone>("casual");
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    if (businessId && businesses[businessId]) {
      setBusiness(businesses[businessId]);
    }
  }, [businessId]);

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Business not found</h1>
          <p className="text-gray-400">
            The review page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  const handleGenerateReview = async () => {
    setLoading(true);
    setIsFallback(false);
    try {
      const res = await fetch("/api/refine-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keywords: selectedKeywords,
          userReview,
          businessName: business.name,
          businessType: business.type,
          rating,
          length: reviewLength,
          tone: reviewTone,
        }),
      });
      const data = await res.json();
      if (data.error) {
        setGeneratedReview(
          "Error generating review. Please try writing your own or try again."
        );
      } else {
        setGeneratedReview(data.review);
        if (data.fallback) {
          setIsFallback(true);
        }
      }
      setStep("copy");
    } catch {
      setGeneratedReview(
        "Error generating review. Please try writing your own or try again."
      );
      setStep("copy");
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    // For ratings 1-3, show the negative feedback form
    if (rating <= 3) {
      setStep("negative-feedback");
    } else {
      // For ratings 4-5, generate and proceed to the copy/Google flow
      handleGenerateReview();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedReview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = generatedReview;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const theme = business.theme;

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{
        background: `linear-gradient(135deg, ${theme.bgGradientFrom}, ${theme.bgGradientTo})`,
      }}
    >
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold"
            style={{ backgroundColor: theme.primaryColor }}
          >
            {business.name.charAt(0)}
          </div>
          <h1
            className="text-3xl font-bold mb-1"
            style={{ color: theme.secondaryColor === "#F0F4F8" || theme.secondaryColor === "#FFF0F6" ? theme.primaryColor : theme.secondaryColor }}
          >
            {business.name}
          </h1>
          <p className="text-gray-600 text-sm">{business.description}</p>
          <p className="mt-2 text-gray-500 text-xs uppercase tracking-wide">
            Share your experience with us
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          {/* Star Rating - Always visible */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How would you rate your experience?
            </label>
            <StarRating rating={rating} onRatingChange={setRating} color={theme.primaryColor} />
          </div>

          {/* Negative Feedback Form - shown for 1-3 star ratings */}
          {step === "negative-feedback" && (
            <NegativeFeedbackForm
              businessId={businessId}
              businessName={business.name}
              rating={rating}
              accentColor={theme.primaryColor}
              onBack={() => setStep("keywords")}
            />
          )}

          {/* Step 1: Keywords + User Input */}
          {step === "keywords" && (
            <>
              <KeywordSelector
                keywords={business.keywords}
                selected={selectedKeywords}
                onToggle={(keyword) => {
                  setSelectedKeywords((prev) =>
                    prev.includes(keyword)
                      ? prev.filter((k) => k !== keyword)
                      : [...prev, keyword]
                  );
                }}
                accentColor={theme.primaryColor}
              />

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Want to add anything specific? (optional)
                </label>
                <textarea
                  value={userReview}
                  onChange={(e) => setUserReview(e.target.value)}
                  placeholder="E.g., The pasta was amazing and the waiter John was very helpful..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 text-gray-800 placeholder-gray-400 resize-none"
                  style={{ focusRingColor: theme.primaryColor } as React.CSSProperties}
                  rows={3}
                />
              </div>

              {/* Tone and Length Selector */}
              <div className="mt-6">
                <ToneSelector
                  length={reviewLength}
                  tone={reviewTone}
                  onLengthChange={setReviewLength}
                  onToneChange={setReviewTone}
                  accentColor={theme.primaryColor}
                />
              </div>

              <button
                onClick={handleContinue}
                disabled={loading || (selectedKeywords.length === 0 && !userReview)}
                className="w-full mt-6 py-3 px-6 rounded-xl text-white font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 hover:shadow-lg"
                style={{ backgroundColor: theme.primaryColor }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    AI is crafting your review...
                  </span>
                ) : rating <= 3 ? (
                  "Continue"
                ) : (
                  "✨ Generate Review"
                )}
              </button>
            </>
          )}

          {/* Step 2: Generated Review + Copy */}
          {step === "copy" && (
            <ReviewGenerator
              review={generatedReview}
              onCopy={handleCopy}
              copied={copied}
              onRegenerate={handleGenerateReview}
              onBack={() => setStep("keywords")}
              loading={loading}
              googleReviewLink={business.googleReviewLink}
              accentColor={theme.primaryColor}
              rating={rating}
              isFallback={isFallback}
            />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400">
          Powered by AI Review Assistant
        </p>
      </div>
    </div>
  );
}
