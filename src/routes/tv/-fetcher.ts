export type TV = {
  id: number;
  name: string;
  poster_path: string;
  first_air_date: string;
  overview: string;
  vote_average: number;
};

export const fetcher = async (tvId: string): Promise<TV[]> => {
  const res = await fetch(`/api/search/tv?query=${tvId}`);
  const json: { page: number; results: TV[] } = await res.json();
  return json.results;
};
