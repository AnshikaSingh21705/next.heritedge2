'use client';
import React from "react";
import utsData from "@/Assets/assets";
import Link from "next/link";
export default function UTPage({ params }) {
  const { slug } = params;
  const ut = utsData.find((u) => u.slug.toLowerCase() === slug.toLowerCase());
  if (!ut) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h1 className="text-3xl font-extrabold mb-4">Union Territory not found</h1>
        <Link href="/" className="text-green-700 hover:underline text-lg font-semibold">
          &larr; Return Home
        </Link>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white px-6 py-10">
      <header className="max-w-5xl mx-auto flex items-center justify-between mb-12">
        <Link href="/" className="text-green-700 hover:underline text-lg font-semibold">
          &larr; Home
        </Link>
        <h1 className="text-4xl font-extrabold text-center flex-1">{ut.name}</h1>
        <div style={{ width: "60px" }} />
      </header>
      <main className="max-w-4xl mx-auto space-y-16 text-center text-gray-800">
        {/* Quick Facts */}
        <section>
          <h2 className="text-3xl font-extrabold mb-6">Quick Facts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { label: "Capital", value: ut.capital },
              { label: "Area", value: ut.area },
              { label: "Population", value: ut.population },
              { label: "Languages", value: ut.languages?.join(", ") }
            ].map((fact, i) => (
              <div
                key={i}
                className="bg-green-50 rounded-lg p-4 shadow-sm border border-green-100"
              >
                <h3 className="font-bold text-xl mb-2">{fact.label}</h3>
                <p className="text-lg italic tracking-wide">{fact.value ?? "Information not available"}</p>
              </div>
            ))}
          </div>
        </section>
        {/* Culture & Traditions */}
        <section>
          <h2 className="text-3xl font-extrabold mb-6">Culture & Traditions</h2>
          <p className="text-lg leading-relaxed italic tracking-wide max-w-xl mx-auto bg-yellow-50 rounded-lg p-6 shadow-sm">
            {ut.culture ?? "Information not available."}
          </p>
        </section>
        {/* Local Cuisine */}
        <section>
          <h2 className="text-3xl font-extrabold mb-6">Local Cuisine</h2>
          <ul className="list-disc list-inside text-lg italic tracking-wide max-w-xl mx-auto space-y-3 bg-yellow-50 rounded-lg p-6 shadow-sm">
            {ut.food && ut.food.length > 0
              ? ut.food.map((dish, i) => <li key={i}>{dish}</li>)
              : <li>Information not available</li>}
          </ul>
        </section>
      </main>
    </div>
  );
}