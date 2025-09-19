export default function ContactPage() {
  return (
    <main
      style={{
        padding: "2rem",
        textAlign: "center",
        minHeight: "100vh",
        backgroundColor: "#f9b985ff", // white background
      }}
    >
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


