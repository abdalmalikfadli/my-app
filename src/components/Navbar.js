import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? { fontWeight: "bold", color: "#007bff" } : {};

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: "1rem", ...isActive("/") }}>
        الرئيسية
      </Link>
      <Link to="/about" style={isActive("/about")}>
        عنّا
      </Link>
    </nav>
  );
}
