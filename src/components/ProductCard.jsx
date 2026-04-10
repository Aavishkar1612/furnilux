export default function ProductCard({ product }) {
  if (!product) return null;

  const handleAddToCart = () => {
    alert(`${product?.name || "Item"} added to cart 🛒`);
  };

  const handleView = () => {
    alert(`Viewing ${product?.name || "item"}`);
  };

  return (
    <div className="card product-card h-100">
      
      {/* IMAGE */}
      <img
        src={product?.image || "https://via.placeholder.com/300"}
        alt={product?.name || "product"}
        className="card-img-top"
      />

      {/* BODY */}
      <div className="card-body d-flex flex-column">

        {/* 🔥 PRODUCT NAME FIX */}
        <h5 className="product-title">
          {product?.name || "No Name"}
        </h5>

        {/* 🔥 PRICE FIX */}
        <p className="product-price">
          ₹ {product?.price ? product.price.toLocaleString() : "0"}
        </p>

        {/* BUTTONS */}
        <div className="mt-auto d-flex gap-2">
          <button
            className="btn btn-custom w-100"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

          <button
            className="btn btn-outline-light w-100"
            onClick={handleView}
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}