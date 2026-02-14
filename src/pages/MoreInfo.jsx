import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function MovieDetails() {
  const { id } = useParams();
  const nav = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    doApi();
  }, []);

  const doApi = async () => {
    const url = `https://www.omdbapi.com/?apikey=5a292f28&i=${id}`;

    try {
      setLoading(true);
      const { data } = await axios.get(url);
      setMovie(data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="vod-wrap"><h3>Loading...</h3></div>;
  }

  if (!movie) {
    return <div className="vod-wrap"><h3>Movie not found</h3></div>;
  }

  return (
    <div className="vod-wrap">
      <div className="details-box">
        <div className="details-left">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450"
            }
            alt={movie.Title}
          />
        </div>

        <div className="details-right">
          <h2>{movie.Title}</h2>

          <p><b>Year:</b> {movie.Year}</p>
          <p><b>Rated:</b> {movie.Rated}</p>
          <p><b>Runtime:</b> {movie.Runtime}</p>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Director:</b> {movie.Director}</p>
          <p><b>Actors:</b> {movie.Actors}</p>
          <p><b>IMDB Rating:</b> {movie.imdbRating}</p>

          <p className="plot">
            <b>Plot:</b> {movie.Plot}
          </p>

          <button className="vod-back" onClick={() => nav(-1)}>
            Back to list
          </button>
        </div>
      </div>
    </div>
  );
}
