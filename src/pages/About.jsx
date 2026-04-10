export default function About() {
  return (
    <div>
      {/* HERO SECTION */}
      <div
        style={{
          height: "60vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1618220179428-22790b461013')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            height: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div className="container text-white">
            <h1 className="display-3 fw-bold">About FurniLux</h1>
            <p className="lead">
              Crafting comfort. Designing elegance.
            </p>
          </div>
        </div>
      </div>

      {/* ABOUT CONTENT */}
      <div className="container section">
        <div className="row align-items-center">
          
          {/* IMAGE */}
          <div className="col-md-6 mb-4">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              className="img-fluid rounded shadow"
              alt="about"
            />
          </div>

          {/* TEXT */}
          <div className="col-md-6 about-text">
            <h2 className="fw-bold mb-3">Who We Are</h2>

            <p>
              FurniLux is a premium furniture brand dedicated to bringing
              elegance, comfort, and functionality into your living spaces.
              Our designs combine modern aesthetics with high-quality
              craftsmanship to create furniture that lasts.
            </p>

            <p>
              From luxurious sofas to handcrafted wooden beds, every product
              is carefully curated to enhance your home experience.
            </p>
          </div>

        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="container section">
        <h2 className="text-center mb-5">Why Choose Us</h2>

        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="p-4 bg-dark rounded shadow h-100">
              <h4 style={{ color: "#c19a6b" }}>Premium Quality</h4>
              <p style={{ color: "#aaa" }}>
                We use only the finest materials to ensure durability and luxury.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="p-4 bg-dark rounded shadow h-100">
              <h4 style={{ color: "#c19a6b" }}>Modern Design</h4>
              <p style={{ color: "#aaa" }}>
                Stylish furniture designed to match contemporary homes.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="p-4 bg-dark rounded shadow h-100">
              <h4 style={{ color: "#c19a6b" }}>Customer First</h4>
              <p style={{ color: "#aaa" }}>
                We prioritize customer satisfaction and seamless experience.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA SECTION */}
      <div className="text-center section" style={{ background: "#111", color: "#fff" }}>
        <h2 className="mb-3">Transform Your Home Today</h2>
        <p style={{ color: "#bbb" }}>
          Discover furniture that defines your lifestyle.
        </p>

        <a href="/products" className="btn btn-custom mt-3 px-4 py-2">
          Explore Collection
        </a>
      </div>
    </div>
  );
}