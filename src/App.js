import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import About from "./pages/About";

export default function App() {
  return (
    <BrowserRouter>
      <div className="vod-topbar">
        <div className="vod-brand">My Vod</div>
        <div className="vod-nav">
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/about">About</Link>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Movies />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/about" element={<About />} />

        
        <Route path="/movie/:id" element={<MovieDetails />} />

        <Route path="*" element={<Movies />} />
      </Routes>
    </BrowserRouter>
  );
}
