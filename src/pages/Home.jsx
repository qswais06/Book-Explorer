import { Link } from "react-router-dom";
import "./css/Home.css";

export default function Home() {
  return (
    <section className="home-page">
      <h1>Welcome to Book Explorer</h1>
      <p>Browse programming books from the Open Library API and inspect book details.</p>
      <img
        src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80"
        alt="Open books stacked on a table"
        className="home-banner"
      />
      <div>
        <Link to="/books" className="home-cta">Explore Books</Link>
      </div>
    </section>
  );
}

