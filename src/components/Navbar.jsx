import { Link } from "react-router-dom";
import "./css/Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">Book Explorer</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
      </div>
    </nav>
  );
}

