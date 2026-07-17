import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "#0f172a",
        color: "white",
      }}
    >
      <h2>ShopNest</h2>
      <div style={{ display: "flex", gap: "25px" }}>
        <Link to="/" style={{ color: "white" }}>Home</Link>
        <Link to="/products" style={{ color: "white" }}>Products</Link>
        <Link to="/cart" style={{ color: "white" }}>Cart ({cartCount})</Link>
      </div>
    </nav>
  );
}

export default Navbar;