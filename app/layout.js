import "./globals.css";
import { Outfit } from "next/font/google";
import ChatbotScripts from "./components/ChatbotScripts";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "HeritEdge",
  description: "Experience the Richness of Heritage Virtually",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={outfit.className}
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundImage: "url('/vibrantbg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        <ChatbotScripts />
        {children}
      </body>
    </html>
  );
}


