export interface Business {
  id: string;
  name: string;
  type: "restaurant" | "shop" | "store" | "hospital" | "salon" | "gym" | "hotel" | "other";
  description: string;
  googleReviewLink: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    bgGradientFrom: string;
    bgGradientTo: string;
    accentColor: string;
  };
  keywords: string[];
  logo?: string; // URL or path to logo
}

// Add your businesses here
export const businesses: Record<string, Business> = {
  "sample-restaurant": {
    id: "sample-restaurant",
    name: "The Golden Plate",
    type: "restaurant",
    description: "Fine dining with a modern twist",
    googleReviewLink: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID_HERE",
    theme: {
      primaryColor: "#D4AF37",
      secondaryColor: "#1a1a2e",
      bgGradientFrom: "#1a1a2e",
      bgGradientTo: "#16213e",
      accentColor: "#D4AF37",
    },
    keywords: [
      "Delicious food",
      "Fresh ingredients",
      "Generous portions",
      "Beautiful presentation",
      "Cozy ambiance",
      "Great menu variety",
      "Fast service",
      "Perfect for families",
      "Amazing desserts",
      "Lovely outdoor seating",
      "Friendly staff",
      "Great value for money",
      "Welcoming atmosphere",
      "Will visit again",
      "Exceeded expectations",
    ],
  },
  "sample-hospital": {
    id: "sample-hospital",
    name: "CareFirst Medical Center",
    type: "hospital",
    description: "Compassionate healthcare for everyone",
    googleReviewLink: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID_HERE",
    theme: {
      primaryColor: "#2E86AB",
      secondaryColor: "#F0F4F8",
      bgGradientFrom: "#F0F4F8",
      bgGradientTo: "#D4E5F7",
      accentColor: "#2E86AB",
    },
    keywords: [
      "Caring doctors",
      "Thorough examination",
      "Short wait times",
      "Clear communication",
      "Modern equipment",
      "Compassionate nurses",
      "Follow-up care",
      "Affordable treatment",
      "Comfortable rooms",
      "Timely appointments",
      "Professional team",
      "Clean and tidy",
      "Quick and efficient",
      "Highly recommend",
      "Exceeded expectations",
    ],
  },
  "sample-salon": {
    id: "sample-salon",
    name: "Glamour Studio",
    type: "salon",
    description: "Where beauty meets perfection",
    googleReviewLink: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID_HERE",
    theme: {
      primaryColor: "#E91E8C",
      secondaryColor: "#FFF0F6",
      bgGradientFrom: "#FFF0F6",
      bgGradientTo: "#FFE0EF",
      accentColor: "#E91E8C",
    },
    keywords: [
      "Skilled stylists",
      "Relaxing experience",
      "Trendy styles",
      "Great consultation",
      "Premium products used",
      "Perfect results",
      "Soothing environment",
      "Attention to detail",
      "Reasonable pricing",
      "Punctual appointments",
      "Friendly staff",
      "Clean and tidy",
      "Highly recommend",
      "Will visit again",
      "Exceeded expectations",
    ],
  },
  "sample-shop": {
    id: "sample-shop",
    name: "Urban Finds",
    type: "shop",
    description: "Curated lifestyle and home essentials",
    googleReviewLink: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID_HERE",
    theme: {
      primaryColor: "#5B21B6",
      secondaryColor: "#1a1a2e",
      bgGradientFrom: "#EDE9FE",
      bgGradientTo: "#DDD6FE",
      accentColor: "#5B21B6",
    },
    keywords: [
      "Wide selection",
      "Well-organized store",
      "Helpful staff",
      "Fair prices",
      "Quality products",
      "Easy checkout",
      "Great deals",
      "Knowledgeable employees",
      "Good return policy",
      "Convenient location",
      "Friendly staff",
      "Clean and tidy",
      "Great value for money",
      "Highly recommend",
      "Will visit again",
    ],
  },
  "sample-gym": {
    id: "sample-gym",
    name: "Iron Pulse Fitness",
    type: "gym",
    description: "Transform your body, elevate your mind",
    googleReviewLink: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID_HERE",
    theme: {
      primaryColor: "#DC2626",
      secondaryColor: "#1a1a2e",
      bgGradientFrom: "#1a1a2e",
      bgGradientTo: "#27272A",
      accentColor: "#DC2626",
    },
    keywords: [
      "Modern equipment",
      "Motivating trainers",
      "Clean facilities",
      "Great atmosphere",
      "Flexible hours",
      "Variety of classes",
      "Affordable membership",
      "Spacious workout area",
      "Friendly community",
      "Well-maintained machines",
      "Professional team",
      "Quick and efficient",
      "Exceeded expectations",
      "Highly recommend",
      "Will visit again",
    ],
  },
  "sample-hotel": {
    id: "sample-hotel",
    name: "Serenity Suites",
    type: "hotel",
    description: "Your home away from home",
    googleReviewLink: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID_HERE",
    theme: {
      primaryColor: "#0D9488",
      secondaryColor: "#1a1a2e",
      bgGradientFrom: "#F0FDFA",
      bgGradientTo: "#CCFBF1",
      accentColor: "#0D9488",
    },
    keywords: [
      "Comfortable beds",
      "Spotless rooms",
      "Excellent breakfast",
      "Stunning views",
      "Helpful concierge",
      "Great location",
      "Peaceful ambiance",
      "Luxurious amenities",
      "Smooth check-in",
      "Attentive housekeeping",
      "Friendly staff",
      "Great value for money",
      "Welcoming atmosphere",
      "Highly recommend",
      "Will visit again",
    ],
  },
};

export function getBusiness(id: string): Business | undefined {
  return businesses[id];
}

export function getAllBusinessIds(): string[] {
  return Object.keys(businesses);
}
