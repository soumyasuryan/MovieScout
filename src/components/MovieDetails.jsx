import React from "react";

function MovieDetail({ movie }) {
  if (!movie) return null; // 🔹 Only render if we have a movie object

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-2xl rounded-2xl">
      {/* Poster + Title */}
      <div className="flex flex-col md:flex-row">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
          alt={movie.Title}
          className="w-64 h-auto rounded-xl shadow-xl"
        />

        <div className="md:ml-8 mt-6 md:mt-0 flex flex-col justify-between">
          <h1 className="text-4xl font-bold">{movie.Title}</h1>
          <p className="text-lg text-gray-600 italic">{movie.Year} • {movie.Runtime}</p>
          <p className="text-md text-gray-500">{movie.Genre}</p>

          <p className="mt-4">
            <span className="font-semibold">Director:</span> {movie.Director}
          </p>
          <p>
            <span className="font-semibold">Actors:</span> {movie.Actors}
          </p>
          <p>
            <span className="font-semibold">Awards:</span> {movie.Awards}
          </p>
        </div>
      </div>

      {/* Plot */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">Plot</h2>
        <p className="text-gray-700">{movie.Plot}</p>
      </div>

      {/* Ratings */}
      {movie.Ratings && movie.Ratings.length > 0 && (
        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-2">Ratings</h2>
          <ul className="list-disc ml-6">
            {movie.Ratings.map((rating, index) => (
              <li key={index}>
                {rating.Source}: <span className="font-bold">{rating.Value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Extra Info */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <p><span className="font-semibold">Language:</span> {movie.Language}</p>
        <p><span className="font-semibold">Country:</span> {movie.Country}</p>
        <p><span className="font-semibold">Box Office:</span> {movie.BoxOffice}</p>
        <p><span className="font-semibold">IMDB Rating:</span> ⭐ {movie.imdbRating}</p>
      </div>
    </div>
  );
}

export default MovieDetail;
