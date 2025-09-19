"use client";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main
      style={{
        padding: "2rem",
        textAlign: "center",
        minHeight: "100vh",
        backgroundColor: "#f1c994ff",
        position: "relative", // needed to position the Home icon
      }}
    >
      {/* Home icon at top-left */}
      <Link href="/" passHref>
        <button
          style={{
            position: "absolute",
            top: "20px",
            left: "20px", // placed on the left
            background: "transparent",
            border: "none",
            borderRadius: "12px",
            padding: "0.5rem 1rem",
            fontSize: "1.5rem",
            cursor: "pointer",
            boxShadow: "0 1px 6px rgba(228,127,48,0.05)",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#e6fff7";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#fffbe6";
            e.currentTarget.style.transform = "scale(1)";
          }}
          aria-label="Go to Home"
        >
          🏠
        </button>
      </Link>

      <h1>Our Services</h1>
      <ul>
        <li>
          🏛 <strong>Virtual Tours</strong> – Experience monuments in 360° panoramic view.  
        </li>
        <li>
          🎧 <strong>Audio Guides</strong> – Learn stories behind the architecture with engaging narrations.  
        </li>
        <li>
          ❓ <strong>Heritage Query</strong> – Ask questions and get instant answers about places and history.  
        </li>
        <li>
          🎨 <strong>Educational Content</strong> – Resources for students, researchers, and culture lovers.  
        </li>
      </ul>
    </main>
  );
}




