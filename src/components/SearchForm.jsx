import axios from 'axios';
import React, { useState } from 'react';
import MovieDetail from './MovieDetails';

function SearchForm() {
  const Api_key = import.meta.env.VITE_MOVIE_API_KEY;
  const [movie_name, setMovieName] = useState('');
  const [movieData, setMovieData] = useState(null);
  const [error, setError] = useState(null);   
  const [loading, setLoading] = useState(false); 

  async function handleSubmit(e) {
    e.preventDefault();

    if (!movie_name.trim()) {
      setError("⚠️ Please enter a movie name.");
      setMovieData(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const url = `https://www.omdbapi.com/?t=${movie_name}&apikey=${Api_key}`;
      const response = await axios.get(url);

      if (response.data.Response === "False") {
        setError("❌ Movie not found. Try again.");
        setMovieData(null);
      } else {
        setMovieData(response.data);
      }
    } catch (err) {
      setError("❌ Something went wrong. Please try later.");
      setMovieData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center">
      <form 
        className="flex flex-col items-center mt-20 space-y-8"
        onSubmit={handleSubmit}
      >
        <h1 className="text-5xl font-bold text-center">
          Search Any Movie
        </h1>

        <h2 className="text-2xl text-gray-600 text-center">
          From classics to the latest hits — search it all
        </h2>

        <div className="flex space-x-4">
          <input 
            type="text" 
            placeholder="Enter Movie Name..." 
            className="h-14 w-96 px-6 text-xl border-4 border-gray-400 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-600"
            onChange={(e) => setMovieName(e.target.value)}
          />
          <input 
            type="submit" 
            value="Search"
            className="bg-green-700 text-white px-6 rounded-lg cursor-pointer hover:bg-green-800 transition"
          />
        </div>
      </form>

   
      {loading && <p className="mt-6 text-blue-600 text-lg">🔄 Loading...</p>}

      {error && <p className="mt-6 text-red-600 text-lg">{error}</p>}

      {movieData && <MovieDetail movie={movieData} />}
    </div>
  );
}

export default SearchForm;



