"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QRPage() {   // ✅ must export a React Component
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,
      qrbox: 250,
    });

    scanner.render(
      (decodedText) => {
        alert(`Scanned: ${decodedText}`);
      },
      (error) => {
        console.warn("QR error:", error);
      }
    );

    return () => {
      scanner.clear().catch((err) =>
        console.error("Scanner clear error:", err)
      );
    };
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: "url('/qrbg.jpg')", // ✅ background from /public
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#fff",
        position: "relative",
      }}
    >
      {/* ✅ Home link */}
      <nav style={{ position: "absolute", top: "20px", left: "20px" }}>
        <Link
          href="/"
          style={{
            padding: "10px 16px",
            background: "rgba(0,0,0,0.5)",
            borderRadius: "8px",
            textDecoration: "none",
            color: "#fff",
            fontWeight: "bold",
          }}
        >
          🏠 Home
        </Link>
      </nav>

      {/* ✅ QR Scanner */}
      <div
        id="reader"
        style={{
          width: "300px",
          padding: "10px",
          background: "rgba(0,0,0,0.4)",
          borderRadius: "12px",
        }}
      ></div>
    </main>
  );
}



