"use client";

interface KeywordSelectorProps {
  keywords: string[];
  selected: string[];
  onToggle: (keyword: string) => void;
  accentColor: string;
}

export default function KeywordSelector({
  keywords,
  selected,
  onToggle,
  accentColor,
}: KeywordSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        What did you love about your experience?
      </label>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => {
          const isSelected = selected.includes(keyword);
          return (
            <button
              key={keyword}
              onClick={() => onToggle(keyword)}
              className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
              style={{
                backgroundColor: isSelected ? accentColor : "transparent",
                color: isSelected ? "white" : "#4B5563",
                borderColor: isSelected ? accentColor : "#E5E7EB",
              }}
            >
              {isSelected && "✓ "}
              {keyword}
            </button>
          );
        })}
      </div>
    </div>
  );
}
