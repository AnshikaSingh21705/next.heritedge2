"use client";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main
      style={{
        padding: "2rem",
        textAlign: "center",
        minHeight: "100vh",
        backgroundColor: "#f1c994ff",
        position: "relative", // to position the home icon
      }}
    >
      {/* Home icon at top-left */}
      <Link href="/" passHref>
        <button
          style={{
            position: "absolute",
            top: "20px",
            left: "20px", 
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

      <h1>About Us</h1>
      <p>
        Welcome to <strong>HeritEdge</strong>, a digital initiative to bring India’s
        rich heritage to your fingertips. Our platform lets you explore monuments,
        culture, and traditions virtually. 
      </p>
      <p>
        We are a team of passionate innovators participating in the 
        <strong> Smart India Hackathon</strong>, aiming to preserve history with 
        modern technology.
      </p>
      <ul>
        <li>📍 Based in India</li>
        <li>🌍 Mission: Heritage for Everyone, Everywhere</li>
        <li>💡 Vision: To make culture accessible through immersive experiences</li>
      </ul>
    </main>
  );
}




