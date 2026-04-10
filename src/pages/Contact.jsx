import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const whatsappLink = `https://wa.me/919999999999?text=Hello, my name is ${name}. ${message}`;

  return (
    <div>
      {/* HERO */}
      <div
        style={{
          height: "50vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.6)",
            height: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div className="container text-white">
            <h1 className="display-4 fw-bold">Contact Us</h1>
            <p className="lead">We’d love to hear from you</p>
          </div>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="container section contact-section">
        <div className="row">
          
          {/* LEFT - FORM */}
          <div className="col-md-6 mb-4">
            <h3 className="mb-3">Send a Message</h3>

            <input
              className="form-control mb-3"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              className="form-control mb-3"
              placeholder="Your Message"
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>

            {/* WhatsApp Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-custom w-100"
            >
              Send via WhatsApp
            </a>
          </div>

          {/* RIGHT - CONTACT INFO */}
          <div className="col-md-6 contact-text">
            <h3 className="mb-3">Get in Touch</h3>

            <p className="contact-subtext">
              Visit our store or contact us directly for inquiries.
            </p>

            <div className="mt-4">
              <p><strong>🏪 Shop Name:</strong> FurniLux Furniture</p>
              <p><strong>📍 Address:</strong> Kolhapur, Maharashtra, India</p>
              <p><strong>📞 Phone:</strong> +91 99999 99999</p>
              <p><strong>📧 Email:</strong> furnilux@gmail.com</p>
            </div>

            {/* MAP */}
            <div className="mt-4">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=Kolhapur&output=embed"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: "10px" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>
      </div>

      {/* CTA */}
      <div
        className="text-center section"
        style={{ background: "#111", color: "#fff" }}
      >
        <h2>Visit Our Showroom</h2>
        <p style={{ color: "#bbb" }}>
          Experience our furniture in real life
        </p>
      </div>
    </div>
  );
}