"use client";
import Script from "next/script";

export default function ChatbotScripts() {
  return (
    <>
      <Script
        src="https://cdn.botpress.cloud/webchat/v3.3/inject.js"
        strategy="beforeInteractive"
      />
      <Script
        src="https://files.bpcontent.cloud/2025/09/18/17/20250918173211-YOHRKD7K.js"
        strategy="afterInteractive"
        defer
        onLoad={() => console.log("✅ Botpress embed script loaded")}
      />
    </>
  );
}
