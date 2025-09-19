"use client";
import Script from "next/script";

export default function ChatbotLoader() {
  return (
    <>
      {/* Botpress inject script */}
      <Script src="https://cdn.botpress.cloud/webchat/v3.3/inject.js" strategy="afterInteractive" />

      {/* Config script from your friend */}
      <Script
        src="https://files.bpcontent.cloud/2025/09/18/17/20250918173211-YOHRKD7K.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("✅ Botpress script loaded");
        }}
      />
    </>
  );
}






