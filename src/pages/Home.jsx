import HeroSection from "../components/HeroSection";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { motion } from "framer-motion";

/* =========================
   ANIMATION VARIANTS
========================= */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/* =========================
   DATA
========================= */
const categories = [
  {
    name: "Sofas",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
  },
  {
    name: "Beds",
    img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0", 
  },
  {
    name: "Chairs",
    img: "https://images.unsplash.com/photo-1616627451515-cbc80e5ece35"
  },
];

const features = [
  {
    title: "Premium Materials",
    text: "High-quality wood and fabrics built to last for years.",
  },
  {
    title: "Elegant Designs",
    text: "Modern and minimal designs that elevate your home.",
  },
  {
    title: "Affordable Luxury",
    text: "Premium feel without breaking your budget.",
  },
];

const testimonials = [
  {
    text: "Amazing quality and fast delivery. My living room looks stunning!",
    name: "Virat Kohli",
  },
  {
    text: "Best furniture store I’ve experienced. Highly recommended!",
    name: "Jaskirat Singh Ranghi",
  },
  {
    text: "Great designs and affordable pricing. Loved it!",
    name: "Hamza Ali Mazari",
  },
];

/* =========================
   COMPONENT
========================= */
export default function Home() {
  return (
    <div>
      {/* HERO */}
      <HeroSection />

      {/* ================= FEATURED ================= */}
      <motion.section
        className="section featured-section"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <h2>Featured Collection</h2>
            <p className="section-subtitle">
              Discover our most loved furniture pieces
            </p>
          </div>

          <motion.div className="row g-4" variants={staggerContainer}>
            {products.slice(0, 3).map((item) => (
              <motion.div
                key={item.id}
                className="col-md-4"
                variants={fadeUp}
                whileHover={{ y: -8 }}
              >
                <div className="featured-card-wrapper">
                  <ProductCard product={item} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <div className="text-center mt-5">
            <a href="/products" className="btn btn-custom px-4 py-2">
              View All Products
            </a>
          </div>
        </div>
      </motion.section>

      {/* ================= CATEGORIES ================= */}
      <motion.section
        className="container section"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
      >
        <div className="text-center mb-5">
          <h2>Shop by Category</h2>
          <p className="section-subtitle">
            Find furniture tailored to your needs
          </p>
        </div>

        <div className="row">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              className="col-md-4 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="category-card">
                <img src={cat.img} alt={cat.name} />
                <div className="category-overlay">
                  <h3>{cat.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ================= FEATURES ================= */}
      <motion.section
        className="container section"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
      >
        <div className="text-center mb-5">
          <h2>Why Choose FurniLux</h2>
          <p className="section-subtitle">
            Designed with passion, built for comfort
          </p>
        </div>

        <div className="row text-center">
          {features.map((item, index) => (
            <motion.div
              key={index}
              className="col-md-4 mb-4"
              whileHover={{ y: -8 }}
            >
              <div className="feature-card h-100">
                <h4>{item.title}</h4>
                <p className="feature-text">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ================= TESTIMONIALS ================= */}
      <motion.section
        className="container section"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
      >
        <div className="text-center mb-5">
          <h2>What Our Customers Say</h2>
        </div>

        <div className="row">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              className="col-md-4 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="testimonial-card h-100">
                <p className="testimonial-text">"{t.text}"</p>
                <h6 className="mt-3">- {t.name}</h6>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}