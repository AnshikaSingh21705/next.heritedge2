'use client';

import React, { useMemo } from "react";
import { useParams } from "next/navigation";
import utsData from "@/Assets/assets";
import Link from "next/link";

export default function UTPage() {
  const params = useParams();
  const slug = params?.slug;

  const ut = useMemo(() => {
    return utsData.find((u) => u.slug.toLowerCase() === slug?.toLowerCase());
  }, [slug]);

  if (!ut) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-green-50">
        <h1 className="text-3xl font-extrabold text-red-600 mb-4">
          Union Territory not found
        </h1>
        <Link
          href="/"
          className="text-green-700 font-semibold text-lg hover:underline mt-4"
        >
          &larr; Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-yellow-50 px-6 py-10">
      {/* Header with Home Link */}
      <header className="max-w-5xl mx-auto mb-12 relative">
        <Link
          href="/"
          className="absolute left-0 top-0 text-green-700 font-semibold text-lg hover:underline"
        >
          &larr; Home
        </Link>
        <h1 className="text-5xl font-extrabold text-yellow-900 drop-shadow-lg text-center">
          {ut.name}
        </h1>
      </header>

      <main className="max-w-5xl mx-auto space-y-20">
        {/* Quick Facts */}
        <section className="text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center">
            {[
              { label: "Capital", value: ut.capital, icon: "🏙️" },
              { label: "Area", value: ut.area, icon: "📏" },
              { label: "Population", value: ut.population, icon: "👥" },
              { label: "Languages", value: ut.languages?.join(", "), icon: "🗣️" }
            ].map((fact, i) => (
              <div
                key={i}
                className="bg-gradient-to-r from-green-50 to-green-100 bg-opacity-90 backdrop-blur-md rounded-xl p-6 shadow-lg hover:scale-105 transition-transform text-center"
              >
                <h3 className="font-bold text-2xl mb-2 flex items-center justify-center gap-2 text-green-700">
                  <span>{fact.icon}</span> {fact.label}
                </h3>
                <p className="text-lg tracking-wide text-gray-800">
                  {fact.value ?? "N/A"}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Culture & Traditions */}
        <section className="text-center">
          <h2 className="text-4xl font-extrabold mb-6 text-yellow-700 drop-shadow-md">
            🎨 Culture & Traditions
          </h2>
          <p className="text-lg leading-relaxed tracking-wide text-gray-800 max-w-xl mx-auto bg-gradient-to-r from-yellow-100 via-white to-yellow-100 bg-opacity-90 backdrop-blur-md rounded-xl p-8 shadow-lg text-center">
            {ut.culture ?? "Information not available."}
          </p>
        </section>

        {/* Local Cuisine */}
        <section className="text-center">
          <h2 className="text-4xl font-extrabold mb-6 text-red-600 drop-shadow-md">
            🍴 Local Cuisine
          </h2>
          <ul className="list-disc list-inside text-lg tracking-wide text-gray-800 max-w-xl mx-auto space-y-3 bg-gradient-to-r from-red-100 via-white to-red-100 bg-opacity-90 backdrop-blur-md rounded-xl p-8 shadow-lg text-center">
            {ut.food && ut.food.length > 0
              ? ut.food.map((dish, i) => <li key={i}>🍲 {dish}</li>)
              : <li>Information not available</li>}
          </ul>
        </section>
      </main>
    </div>
  );
}


