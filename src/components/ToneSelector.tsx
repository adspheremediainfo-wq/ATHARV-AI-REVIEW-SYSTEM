"use client";

import { ReviewLength, ReviewTone } from "@/lib/fallback-review";

interface ToneSelectorProps {
  length: ReviewLength;
  tone: ReviewTone;
  onLengthChange: (length: ReviewLength) => void;
  onToneChange: (tone: ReviewTone) => void;
  accentColor: string;
}

const lengthOptions: { value: ReviewLength; label: string; description: string }[] = [
  { value: "short", label: "Short", description: "1-2 sentences" },
  { value: "medium", label: "Medium", description: "3-4 sentences" },
  { value: "detailed", label: "Detailed", description: "5+ sentences" },
];

const toneOptions: { value: ReviewTone; label: string; emoji: string }[] = [
  { value: "professional", label: "Professional", emoji: "💼" },
  { value: "casual", label: "Casual", emoji: "😊" },
  { value: "enthusiastic", label: "Enthusiastic", emoji: "🎉" },
  { value: "heartfelt", label: "Heartfelt", emoji: "💖" },
];

export default function ToneSelector({
  length,
  tone,
  onLengthChange,
  onToneChange,
  accentColor,
}: ToneSelectorProps) {
  return (
    <div className="space-y-4">
      {/* Length Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Review Length
        </label>
        <div className="grid grid-cols-3 gap-2">
          {lengthOptions.map((option) => {
            const isSelected = length === option.value;
            return (
              <button
                key={option.value}
                onClick={() => onLengthChange(option.value)}
                className="py-2 px-3 rounded-lg text-center border transition-all duration-200"
                style={{
                  backgroundColor: isSelected ? accentColor : "transparent",
                  color: isSelected ? "white" : "#4B5563",
                  borderColor: isSelected ? accentColor : "#E5E7EB",
                }}
              >
                <div className="text-sm font-medium">{option.label}</div>
                <div
                  className="text-xs mt-0.5"
                  style={{ opacity: isSelected ? 0.9 : 0.6 }}
                >
                  {option.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tone Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Review Tone
        </label>
        <div className="grid grid-cols-2 gap-2">
          {toneOptions.map((option) => {
            const isSelected = tone === option.value;
            return (
              <button
                key={option.value}
                onClick={() => onToneChange(option.value)}
                className="py-2 px-3 rounded-lg text-center border transition-all duration-200"
                style={{
                  backgroundColor: isSelected ? accentColor : "transparent",
                  color: isSelected ? "white" : "#4B5563",
                  borderColor: isSelected ? accentColor : "#E5E7EB",
                }}
              >
                <span className="text-sm font-medium">
                  {option.emoji} {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
