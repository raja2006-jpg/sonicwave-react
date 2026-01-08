import Navbar from "../components/Navbar";

function Contact() {
  const sendMessage = () => {
    alert("Thank you for contacting SonicWave! We’ll get back to you soon.");
  };

  return (
    <>
      <Navbar cartCount={0} toggleCart={() => {}} />

      <div className="contact-page">
        {/* LEFT INFO PANEL */}
        <div className="contact-info">
          <h1>Get in Touch</h1>
          <p>
            Have questions about SonicWave products, orders, or support?
            Our team is always ready to help you.
          </p>

          <div className="info-item">📍 Chennai, India</div>
          <div className="info-item">📧 support@sonicwave.com</div>
          <div className="info-item">📞 +91 98765 43210</div>
          <div className="info-item">⏰ Mon – Sat : 9 AM – 7 PM</div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="contact-form">
          <h2>Contact Us</h2>

          <label>Your Name</label>
          <input type="text" placeholder="Enter your name" />

          <label>Your Email</label>
          <input type="email" placeholder="Enter your email" />

          <label>Your Message</label>
          <textarea rows="5" placeholder="Type your message here..." />

          <button onClick={sendMessage}>Send Message</button>
        </div>
      </div>
    </>
  );
}

export default Contact;
