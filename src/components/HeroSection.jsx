import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section
      className="hero-section d-flex align-items-center text-center"
      style={{
        minHeight: "90vh",
       backgroundImage:
  "url('https://images.unsplash.com/photo-1615873968403-89e068629265')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* DARK OVERLAY */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.7)",
        }}
      ></div>

      {/* CONTENT */}
      <div className="container position-relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "700",
              color: "#c19a6b",
            }}
          >
            Elevate Your Living Space
          </h1>

          <p
            style={{
              maxWidth: "600px",
              margin: "20px auto",
              fontSize: "1.1rem",
              color: "#fff",
            }}
          >
            Discover premium furniture crafted with elegance, comfort and
            modern design.
          </p>

          {/* BUTTONS */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <button
              className="btn btn-custom px-4 py-2"
              onClick={() => navigate("/products")}
            >
              Shop Now
            </button>

            <button
              className="btn btn-outline-light px-4 py-2"
              onClick={() => navigate("/about")}
            >
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}