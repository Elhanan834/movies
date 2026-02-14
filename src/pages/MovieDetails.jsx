import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function MovieDetails() {
  const { id } = useParams();
  const nav = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    const doApi = async () => {
      const url = `https://www.omdbapi.com/?apikey=5a292f28&i=${id}&plot=full`;
      try {
        const { data } = await axios.get(url);

        if (data?.Response === "True") {
          setMovie(data);
          setErr("");
        } else {
          setMovie(null);
          setErr(data?.Error || "Movie not found");
        }
      } catch (e) {
        console.log(e);
        setMovie(null);
        setErr("Request failed");
      } finally {
        setLoading(false);
      }
    };

    doApi();
  }, [id]);

  if (loading) return <div className="vod-wrap"><h3>Loading...</h3></div>;

  if (!movie) {
    return (
      <div className="vod-wrap">
        <button className="vod-back" onClick={() => nav(-1)}>Back</button>
        <h3>{err}</h3>
      </div>
    );
  }

  const ratings = Array.isArray(movie.Ratings) ? movie.Ratings : [];

  return (
    <div className="vod-wrap">
      <div className="vod-details">
        <button className="vod-back" onClick={() => nav(-1)}>Back to list</button>

        <div className="vod-details-grid">
          <div className="vod-details-left">
            <img
              className="vod-details-poster"
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}
              alt={movie.Title}
            />
          </div>

          <div className="vod-details-right">
            <h1 className="vod-details-title">{movie.Title}</h1>
            <div className="vod-details-sub">
              {movie.Year} • {movie.Runtime} • {movie.Genre} • {movie.Rated}
            </div>

            <div className="vod-badges">
              <span className="vod-badge vod-badge-yellow">IMDB {movie.imdbRating}</span>
              <span className="vod-badge">Votes {movie.imdbVotes}</span>
              <span className="vod-badge">Type {movie.Type}</span>
            </div>

            <div className="vod-info">
              <div><b>Director:</b> {movie.Director}</div>
              <div><b>Writer:</b> {movie.Writer}</div>
              <div><b>Actors:</b> {movie.Actors}</div>
              <div><b>Country:</b> {movie.Country}</div>
              <div><b>Language:</b> {movie.Language}</div>
              <div><b>Released:</b> {movie.Released}</div>
              <div><b>Production:</b> {movie.Production}</div>
              <div><b>Awards:</b> {movie.Awards}</div>
              <div><b>BoxOffice:</b> {movie.BoxOffice}</div>
            </div>

            <div className="vod-plot">
              <b>Plot:</b> {movie.Plot}
            </div>

            {ratings.length > 0 && (
              <div className="vod-ratings">
                <div className="vod-ratings-title">Ratings</div>
                {ratings.map((r, i) => (
                  <div key={`${r.Source}-${i}`} className="vod-rating-row">
                    <span>{r.Source}</span>
                    <span>{r.Value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
