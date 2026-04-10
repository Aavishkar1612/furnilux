import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { motion } from "framer-motion";

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const location = useLocation(); // ✅ INSIDE COMPONENT

  // ✅ Handle URL params safely
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get("category");
    const searchParam = params.get("search");

    if (categoryParam) setCategory(categoryParam);
    if (searchParam) setSearch(searchParam);
  }, [location.search]);

  const filteredProducts = products.filter((item) => {
    return (
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category)
    );
  });

  return (
    <div className="container section">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-5"
      >
        <h2>Our Collection</h2>
        <p>Explore premium furniture crafted for modern living</p>
      </motion.div>

      {/* FILTERS */}
      <div className="row mb-4">
        {/* SEARCH */}
        <div className="col-md-6 mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search furniture..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* CATEGORY */}
        <div className="col-md-6 mb-3">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Sofa">Sofa</option>
            <option value="Bed">Bed</option>
            <option value="Chair">Chair</option>
            <option value="Table">Table</option>
          </select>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <ProductCard product={item} />
            </div>
          ))
        ) : (
          <div className="text-center mt-5">
            <h5>No products found</h5>
            <button
              className="btn btn-custom mt-3"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}