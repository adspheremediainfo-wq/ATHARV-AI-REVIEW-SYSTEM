import Link from "next/link";
import { businesses } from "@/config/businesses";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">
            AI Review System
          </h1>
          <p className="text-gray-400 text-lg">
            Help businesses get better reviews with AI-powered assistance
          </p>
        </div>

        {/* Demo Businesses */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-white mb-4">
            Demo Businesses
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {Object.values(businesses).map((business) => (
              <Link
                key={business.id}
                href={`/review/${business.id}`}
                className="block bg-white/5 backdrop-blur border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all group"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold mb-3"
                  style={{ backgroundColor: business.theme.primaryColor }}
                >
                  {business.name.charAt(0)}
                </div>
                <h3 className="text-white font-semibold group-hover:text-blue-300 transition-colors">
                  {business.name}
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  {business.description}
                </p>
                <span className="inline-block mt-3 text-xs px-2 py-1 rounded-full bg-white/10 text-gray-300 capitalize">
                  {business.type}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/admin"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            Admin Dashboard
          </Link>
        </div>

        {/* Setup Info */}
        <div className="mt-12 bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6">
          <h3 className="text-white font-semibold mb-3">Quick Setup</h3>
          <ol className="text-gray-400 text-sm space-y-2 list-decimal list-inside">
            <li>
              Add your Gemini API key to{" "}
              <code className="bg-white/10 px-2 py-0.5 rounded text-xs text-gray-300">
                .env.local
              </code>
            </li>
            <li>Configure your businesses in{" "}
              <code className="bg-white/10 px-2 py-0.5 rounded text-xs text-gray-300">
                src/config/businesses.ts
              </code>
            </li>
            <li>Generate QR codes from the Admin Dashboard</li>
            <li>Print QR codes and place them at your business</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
