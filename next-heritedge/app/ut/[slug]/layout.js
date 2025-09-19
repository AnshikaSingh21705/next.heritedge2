"use client";

import { useEffect } from "react";

export default function UTLayout({ children }) {
  useEffect(() => {
    // Save existing body bg style to restore later if needed:
    const originalBg = document.body.style.backgroundImage;

    // Override background for UT pages
    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor = "white";

    return () => {
      // Restore original background when leaving
      document.body.style.backgroundImage = originalBg;
      document.body.style.backgroundColor = "";
    };
  }, []);

  return <>{children}</>;
}

