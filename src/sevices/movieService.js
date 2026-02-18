const API_KEY = "SİZİN_API_KEYİNİZ";
const BASE_URL = "https://api.themoviedb.org/3";

export const getMovies = async (endpoint, searchQuery = "") => {
  const url = searchQuery 
    ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${searchQuery}`
    : `${BASE_URL}${endpoint}?api_key=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Veri çekilemedi");
  return res.json();
};