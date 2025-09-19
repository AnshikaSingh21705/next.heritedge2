"use client";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main
      style={{
        padding: "2rem",
        textAlign: "center",
        minHeight: "100vh",
        backgroundColor: "#f1c994ff",
        position: "relative", // needed for Home icon positioning
      }}
    >
      {/* Home icon at top-left */}
      <Link href="/" passHref>
        <button
          style={{
            position: "absolute",
            top: "20px",
            left: "20px", // changed from right to left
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

      <h1>Contact Us</h1>
      <p>We’d love to hear from you! Reach out for queries, collaborations, or feedback.</p>

      <p><strong>Email:</strong> contact@heritedge.in</p>
      <p><strong>Phone:</strong> +919996663332</p>
      <p><strong>Address:</strong> HeritEdge HQ, New Delhi, India</p>

      <form>
        <label>Your Name</label><br />
        <input type="text" placeholder="Enter your name" /><br /><br />

        <label>Your Email</label><br />
        <input type="email" placeholder="Enter your email" /><br /><br />

        <label>Message</label><br />
        <textarea placeholder="Write your message..."></textarea><br /><br />

        <button type="submit">Send Message</button>
      </form>
    </main>
  );
}



