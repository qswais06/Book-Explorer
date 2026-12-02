import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Books from "./pages/Books"
import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import "./App.css";

export default function App() {
  return (
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
   
  );
}

