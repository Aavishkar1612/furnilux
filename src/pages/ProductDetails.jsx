import { useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();

  // ✅ Safe parsing
  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return (
      <div className="container text-center section">
        <h2>Product not found</h2>
      </div>
    );
  }

  // ✅ Safe WhatsApp link
  const whatsappLink = `https://wa.me/919999999999?text=${encodeURIComponent(
    `Hello, I want to buy ${product.name} for ₹${product.price}`
  )}`;

  return (
    <div className="container section">
      <div className="row align-items-center">
        
        {/* IMAGE */}
        <div className="col-md-6 mb-4">
          <img
            src={product?.image}
            alt={product?.name}
            className="img-fluid rounded shadow"
            style={{
              width: "100%",
              maxHeight: "500px",
              objectFit: "cover",
            }}
          />
        </div>

        {/* DETAILS */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">{product?.name}</h2>

          {/* PRICE */}
          <h3 style={{ color: "#c19a6b" }} className="mb-3">
            ₹{product?.price}
          </h3>

          {/* RATING */}
          <p className="mb-3" style={{ color: "#ffc107" }}>
            ★★★★☆{" "}
            <span style={{ color: "#aaa" }}>
              (120 reviews)
            </span>
          </p>

          {/* DESCRIPTION (SAFE) */}
          <p style={{ color: "#ccc" }}>
            {product?.description ||
              "This premium furniture piece is crafted with high-quality materials and modern design, perfect for enhancing your living space."}
          </p>

          {/* FEATURES */}
          <ul style={{ color: "#aaa" }}>
            <li>Premium quality wood</li>
            <li>Modern elegant design</li>
            <li>Durable & long-lasting</li>
            <li>1 Year warranty</li>
          </ul>

          {/* BUTTONS */}
          <div className="mt-4 d-flex gap-3">
            <button className="btn btn-custom px-4">
              Add to Cart
            </button>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-success px-4"
            >
              WhatsApp Order
            </a>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="mt-5">
        <h3 className="mb-4">Related Products</h3>

        <div className="row">
          {products
            ?.filter((p) => p.id !== product.id)
            ?.slice(0, 3)
            ?.map((item) => (
              <div className="col-md-4 mb-4" key={item.id}>
                <div className="card bg-dark text-white border-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img-top"
                    style={{
                      height: "200px",
                      objectFit: "cover",
                    }}
                  />
                  <div className="card-body">
                    <h6>{item.name}</h6>
                    <p style={{ color: "#c19a6b" }}>
                      ₹{item.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}