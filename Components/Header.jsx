"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact Us", path: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <>
      <header
        style={{
          position: "relative",
          width: "100vw",
          minHeight: "720px",
          overflow: "hidden",
          fontFamily: "'Montserrat', Arial, sans-serif",
        }}
      >
        {/* Navbar at the very top */}
        <nav
          style={{
            width: "100%",
            zIndex: 20,
            display: "flex",
            justifyContent: "center",
            gap: "6rem",
            padding: "18px 0 10px 0",
          }}
        >
          {tabs.map((tab) => {
            const isActive = pathname === tab.path;
            return (
              <Link key={tab.name} href={tab.path} passHref>
                <button
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg, #e2a114ff, #edeaddff)"
                      : "#fffbe6",
                    color: isActive ? "#35031bff" : "#034332ff",
                    border: isActive
                      ? "2px solid #e47f30"
                      : "2px solid #e9b945",
                    boxShadow: isActive
                      ? "0 2px 16px rgba(228,127,48,0.10)"
                      : "0 1px 6px rgba(228,127,48,0.05)",
                    borderRadius: "12px",
                    fontWeight: "bold",
                    fontSize: "1.5rem",
                    letterSpacing: "1.1px",
                    padding: "0.55rem 2.1rem",
                    cursor: "pointer",
                    outline: "none",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "#e6fff7";
                      e.currentTarget.style.transform = "scale(1.05)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "#fffbe6";
                      e.currentTarget.style.transform = "scale(1)";
                    }
                  }}
                >
                  {tab.name}
                </button>
              </Link>
            );
          })}
        </nav>

        {/* India image - no overlay */}
        <div
          style={{
            position: "absolute",
            top: "80px", // adjust to match navbar height for perfect alignment
            left: 0,
            width: "100%",
            height: "auto",
            zIndex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <img
            src="/india.jpg"
            alt="India"
            style={{
              width: "100%",
              height: "589px",
              objectFit: "unset",
              maxWidth: "none",
              display: "block",
            }}
          />
        </div>

        {/* HeritEdge centered with 3D effect */}
        <div
          style={{
            position: "absolute",
            top: "68px", // match to navbar height
            left: 0,
            height: "589px",
            width: "100vw",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <h1
            style={{
              fontSize: "5.8rem",
              fontWeight: 900,
              color: "#106652",
              fontFamily: "'Montserrat', Arial, sans-serif",
              letterSpacing: "0.45em",
              margin: 0,
              padding: 0,
              textAlign: "center",
              textShadow:
                "2px 3px 0 #f0c66a, 3px 7px 0 #185555, 4px 10px 28px #032e26",
              userSelect: "none",
            }}
          >
            HeritEdge
          </h1>
        </div>
      </header>

      {/* Slogan below header, not overlapping image */}
      <div
        style={{
          width: "100vw",
          overflow: "hidden",
          margin: "0 auto",
          fontWeight: "bold",
          fontSize: "1.8rem",
          fontFamily: "'Montserrat', Arial, sans-serif",
          color: "#960c43ff",
          background: "linear-gradient(135deg, #e9b945, #f6e5a3)",
          border:  "2px solid #FF9800",
          userSelect: "none",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontWeight: 800,
            fontSize: "2.2rem",
            fontFamily: "'Montserrat', Arial, sans-serif",
            color: "#5a1604ff",
            background: "none",
            border: "none",
            animation: "marqueeLeft 15s linear infinite",
            whiteSpace: "nowrap",
            padding: "0 8px",
          }}
        >
          “Experience the Richness of Heritage Virtually. Try Virtual View of Monuments. Ask your Query”
        </span>
        <style>{`
          @keyframes marqueeLeft {
            0%   { transform: translateX(100vw);}
            100% { transform: translateX(-100vw);}
          }
        `}</style>
      </div>
    </>
  );
}