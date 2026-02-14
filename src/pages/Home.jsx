import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Movies() {
  const [query, setQuery] = useState("");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  const doSearch = async () => {
    if (!query) return;

    const url = `https://www.omdbapi.com/?apikey=5a292f28&s=${query}`;

    try {
      setLoading(true);
      const { data } = await axios.get(url);

      if (data.Response === "True") {
        setList(data.Search);
      } else {
        setList([]);
      }

      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h2>Movie Search</h2>

      {/* חיפוש */}
      <div className="row mb-3">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Search movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <button className="btn btn-primary w-100" onClick={doSearch}>
            Search
          </button>
        </div>
      </div>

      {loading && <h4>Loading...</h4>}

      {/* רשימה */}
      <div className="row">
        {list.map(item => (
          <div key={item.imdbID} className="col-md-3 mb-4">
            <div className="card h-100">
              <img
                src={
                  item.Poster !== "N/A"
                    ? item.Poster
                    : "https://via.placeholder.com/300x450"
                }
                className="card-img-top"
                alt={item.Title}
              />

              <div className="card-body">
                <h6>{item.Title}</h6>
                <div>Year: {item.Year}</div>

                <Link
                  to={`/info/${item.imdbID}`}
                  className="btn btn-outline-dark mt-2 w-100"
                >
                  More Info
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
