"use client";

import { useState, useEffect } from "react";
import { businesses } from "@/config/businesses";

export default function AdminPage() {
  const [qrCodes, setQrCodes] = useState<Record<string, string>>({});
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const generateQR = async (businessId: string) => {
    const url = `${baseUrl}/review/${businessId}`;
    try {
      const res = await fetch(`/api/generate-qr?url=${encodeURIComponent(url)}`);
      const data = await res.json();
      setQrCodes((prev) => ({ ...prev, [businessId]: data.qrCode }));
    } catch (error) {
      console.error("Error generating QR:", error);
    }
  };

  const downloadQR = (businessId: string, businessName: string) => {
    const qr = qrCodes[businessId];
    if (!qr) return;
    const link = document.createElement("a");
    link.download = `qr-${businessName.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.href = qr;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mb-8">
          Generate QR codes for your businesses. Customers scan these to leave
          reviews.
        </p>

        {baseUrl && (
          <div className="mb-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-sm text-blue-800">
              <strong>Base URL:</strong> {baseUrl}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              QR codes will point to: {baseUrl}/review/[business-id]
            </p>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.values(businesses).map((business) => (
            <div
              key={business.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: business.theme.primaryColor }}
                >
                  {business.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {business.name}
                  </h3>
                  <p className="text-xs text-gray-500 capitalize">
                    {business.type}
                  </p>
                </div>
              </div>

              <p className="text-xs text-gray-500 mb-3 font-mono break-all">
                /review/{business.id}
              </p>

              {qrCodes[business.id] ? (
                <div className="text-center">
                  <img
                    src={qrCodes[business.id]}
                    alt={`QR for ${business.name}`}
                    className="mx-auto mb-3 rounded-lg"
                    width={200}
                    height={200}
                  />
                  <button
                    onClick={() => downloadQR(business.id, business.name)}
                    className="text-sm px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
                  >
                    Download QR
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => generateQR(business.id)}
                  className="w-full py-2 px-4 rounded-lg text-sm font-medium text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: business.theme.primaryColor }}
                >
                  Generate QR Code
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            How to Add a New Business
          </h2>
          <ol className="space-y-3 text-sm text-gray-700 list-decimal list-inside">
            <li>
              Open{" "}
              <code className="bg-gray-100 px-2 py-0.5 rounded text-xs">
                src/config/businesses.ts
              </code>
            </li>
            <li>
              Add a new entry to the <code className="bg-gray-100 px-2 py-0.5 rounded text-xs">businesses</code> object
            </li>
            <li>
              Set the <code className="bg-gray-100 px-2 py-0.5 rounded text-xs">googleReviewLink</code> to your Google Place ID review URL
            </li>
            <li>
              Customize the theme colors, keywords, and business info
            </li>
            <li>Deploy and generate QR codes from this admin page</li>
          </ol>

          <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
            <p className="text-xs text-yellow-800">
              <strong>Finding your Google Review Link:</strong> Search your
              business on Google Maps → Click &quot;Write a review&quot; → Copy the URL.
              Or use:{" "}
              <code className="bg-yellow-100 px-1 rounded">
                https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID
              </code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
