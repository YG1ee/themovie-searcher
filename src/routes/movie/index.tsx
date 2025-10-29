import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { fetcher, type Movie } from "./-fetcher";

const RouteComponent = () => {
  const search = Route.useSearch();
  const movieName = search.movieName || "";

  const { data, isFetching } = useQuery({
    queryKey: ["tv", movieName],
    queryFn: async () => fetcher(movieName),
    enabled: !!movieName,
    placeholderData: keepPreviousData,
  });

  const nav = useNavigate({ from: "/movie" });

  if (!movieName || isFetching)
    return (
      <section>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const {
              currentTarget: {
                movieName: { value: movieName },
              },
            } = e;
            nav({
              search: { movieName },
            });
          }}
          className="flex gap-4"
        >
          <span>영화를 검색해보세요:</span>
          <input
            name="movieName"
            className="outline px-1 rounded read-only:opacity-50"
            readOnly={isFetching}
            defaultValue={movieName}
          />
          <button type="submit"> </button>
        </form>
      </section>
    );

  const legends: { str: string; key: keyof Movie }[] = [
    { str: "이름", key: "title" },
    { str: "이미지", key: "poster_path" },
    { str: "개봉일", key: "release_date" },
    { str: "개요", key: "overview" },
    { str: "평점", key: "vote_average" },
  ];

  return (
    <>
      <nav>
        <Link from={Route.fullPath} search={{ movieName: undefined }}>
          다시 검색하기
        </Link>
      </nav>
      <section className="flex flex-col gap-8 px-4 py-2">
        {data?.map((datum) => (
          <table className="w-1/4 min-w-96 max-w-xl mx-auto" key={datum.id}>
            <tbody>
              {legends.map((l) => (
                <tr key={l.str}>
                  <td className="flex flex-col gap-1 py-1">
                    <label htmlFor={`${datum.id} ${l.key}`} className="px-1">
                      {l.str}
                    </label>
                    {l.key === "overview" ? (
                      <textarea
                        id={`${datum.id} ${l.key}`}
                        className="outline px-2 py-1 rounded"
                        readOnly
                        onClick={(e) =>
                          navigator.clipboard.writeText(e.currentTarget.value)
                        }
                        rows={4}
                        value={datum[l.key]}
                      />
                    ) : (
                      <input
                        id={`${datum.id} ${l.key}`}
                        className="outline px-2 py-1 rounded"
                        readOnly
                        onClick={(e) =>
                          navigator.clipboard.writeText(e.currentTarget.value)
                        }
                        value={datum[l.key]}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </section>
    </>
  );
};

export const Route = createFileRoute("/movie/")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>) => ({
    movieName:
      typeof search.movieName === "string" ? search.movieName : undefined,
  }),
});
