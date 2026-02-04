const API_KEY = "7cd47fca429c7f6cf454f3103bc6d719";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error(`Error: `, error);
    alert("Error");
  }
};

export const searchMovies = async (query) => {
  try {
    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
    );
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error(`Error: `, error);
    alert("Error");
  }
};
