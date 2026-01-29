const API_KEY = "901cbd476cba6fe165542b6752bb331a";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    if (!data.results) {
      throw new Error("Invalid API response format");
    }
    
    return data.results;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    throw error;
  }
};

export const searchMovies = async (query) => {
  try {
    if (!query || !query.trim()) {
      throw new Error("Search query cannot be empty");
    }
    
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        query.trim()
      )}`
    );
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    if (!data.results) {
      throw new Error("Invalid API response format");
    }
    
    return data.results;
  } catch (error) {
    console.error("Error searching movies:", error);
    throw error;
  }
};