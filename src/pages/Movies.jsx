import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Movies() {
  const [query, setQuery] = useState("");
  const [list, setList] = useState([]);
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const doSearch = async (e) => {
    e?.preventDefault();
    if (!query.trim()) return;
    const url = `https://www.omdbapi.com/?apikey=5a292f28&s=${encodeURIComponent(query.trim())}`;

    try {
      setLoading(true);
      const { data } = await axios.get(url);
   if (data.Response === "True") {
  const uniqueMovies = Array.from(
    new Map((data.Search || []).map((movie) => [movie.imdbID, movie])).values()
  );

  setList(uniqueMovies);
} else {
  setList([]);
}

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h2>Movie Search</h2>

      <div className="row mb-3">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Search movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") doSearch(e);
            }}
          />
        </div>

        <div className="col-md-4">
          <button type="button" className="btn btn-primary w-100" onClick={doSearch}>
            Search
          </button>
        </div>
      </div>

      {loading && <h4>Loading...</h4>}

      <div className="row">
       {list.map((item, index) => (
  <div key={`${item.imdbID}-${index}`} className="col-md-3 mb-4">

            <div className="card h-100">
              <img
                src={item.Poster !== "N/A" ? item.Poster : "https://via.placeholder.com/300x450"}
                className="card-img-top"
                alt={item.Title}
              />
              <div className="card-body">
                <h6>{item.Title}</h6>
                <div>Year: {item.Year}</div>

                <Link
  to={`/movie/${item.imdbID}`}
  className="btn btn-sm btn-outline-secondary mt-2"
>
  More info
</Link>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
