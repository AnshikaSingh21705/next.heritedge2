"use client";

import { useEffect } from "react";

export default function UTLayout({ children }) {
  useEffect(() => {
    // Save existing body bg style to restore later if needed
    const originalBgImage = document.body.style.backgroundImage;
    const originalBgColor = document.body.style.backgroundColor;

    // Override background for UT pages
    document.body.style.backgroundImage = 'url("/utbg.jpg")'; // your UT background
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.backgroundColor = ""; // clear color so image shows

    return () => {
      // Restore original background when leaving
      document.body.style.backgroundImage = originalBgImage;
      document.body.style.backgroundColor = originalBgColor;
    };
  }, []);

  return <>{children}</>;
}


