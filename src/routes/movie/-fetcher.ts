export type Movie = {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  overview: string;
  vote_average: number;
};

export const fetcher = async (movieId: string): Promise<Movie[]> => {
  const res = await fetch(`/api/search/movie?query=${movieId}`);
  const json: { page: number; results: Movie[] } = await res.json();
  return json.results;
};
