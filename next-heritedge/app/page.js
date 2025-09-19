"use client";

import Link from "next/link";
import Header from "@/Components/Header";
import Footer from "@/Components/Footer";
import UTcards from "@/Components/UTcards";
import ChatbotLoader from "@/Components/ChatbotLoader";

export default function HomePage() {
  const buttonBaseStyle = {
    padding: "24px 52px",
    borderRadius: "15px",
    fontWeight: 700,
    fontSize: "2.5rem",
    letterSpacing: "1.5px",
    fontFamily: "'Montserrat', Arial, sans-serif",
    cursor: "pointer",
    userSelect: "none",
    display: "inline-block",
    transition: "transform 0.3s, boxShadow 0.3s",
  };

  const vrButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #e9b945, #f6e5a3)",
    color: "#64063bff",
    border: "2px solid #FF9800",
    boxShadow: "0 6px 24px rgba(255, 152, 0, 0.35)",
  };

  return (
    <>
      <ChatbotLoader />
      <Header />

      <main style={{ minHeight: "700px", position: "relative" }}>
        <div
          style={{
            width: "100%",
            maxWidth: "900px",
            margin: "40px auto",
            display: "flex",
            justifyContent: "center", // center since only 1 button
           
          }}
        >
          <Link
            href="/vr"
            style={vrButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.boxShadow =
                "0 10px 36px rgba(255, 152, 0, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 6px 24px rgba(255, 152, 0, 0.35)";
            }}
          >
            Try VR Experience
          </Link>
        </div>

        <UTcards />
      </main>

      <Footer />
    </>
  );
}








