import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./css/Books.css";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://openlibrary.org/search.json?q=programming")
      .then((response) => {
        console.log(response.data);
        setBooks(response.data.docs);
      })
      .catch((err) => {
        console.log(err);
        setError("Failed to load books.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="status-text">Loading...</p>;
  }

  if (error) {
    return <p className="status-text error-text">{error.message}</p>;
  }

  return (
  <div>
    <h2>Programming Books</h2>
    {books.map((book) => {
      const id = book.key.replace("/works/", "");

      return (
        <div key={book.key}>
          <Link to={`/books/${id}`}>
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
              />
            ) : (
              <p>No cover</p>
            )}
            <h3>{book.title}</h3>
          </Link>
          <p>{book.author_name?.[0] || "No author"}</p>
        </div>
      );
    })}
  </div>
);

  
}

