import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black px-5 py-3 shadow">
      <Link className="navbar-brand fw-bold fs-3" to="/">
        Furni<span style={{ color: "#c19a6b" }}>Lux</span>
      </Link>

      <button
        className="navbar-toggler"
        data-bs-toggle="collapse"
        data-bs-target="#nav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="nav">
        <ul className="navbar-nav ms-auto gap-4">
          <li><Link className="nav-link" to="/">Home</Link></li>
          <li><Link className="nav-link" to="/products">Shop</Link></li>
          <li><Link className="nav-link" to="/about">About</Link></li>
          <li><Link className="nav-link" to="/contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}