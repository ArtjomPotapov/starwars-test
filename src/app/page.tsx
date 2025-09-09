"use client";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@apollo/client/react";
import { ALL_PEOPLE } from "./graphql/queries";
import Link from "next/link";

interface Person {
  id: string;
  name: string;
  birthYear?: string;
  species?: { name: string };
  homeworld?: { name: string };
  filmConnection?: { totalCount: number };
}

interface AllPeopleData {
  allPeople: {
    edges: Array<{ node: Person }>;
    pageInfo: {
      endCursor: string;
      hasNextPage: boolean;
    };
  };
}

export default function Home() {
  const [people, setPeople] = useState<Person[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasNext, setHasNext] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"asc" | "desc">("asc");

  const { data, loading, error, fetchMore } = useQuery<AllPeopleData>(ALL_PEOPLE, {
    variables: { first: 12, after: null as string | null },
    notifyOnNetworkStatusChange: true,
  });

  useEffect(() => {
    if (!data?.allPeople) return;
    const { edges, pageInfo } = data.allPeople;
    setPeople(edges.map((e: any) => e.node) as Person[]);
    setCursor(pageInfo.endCursor);
    setHasNext(pageInfo.hasNextPage);
  }, [data]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = people.filter((p) => p.name.toLowerCase().includes(q));
    list.sort(
      (a, b) => a.name.localeCompare(b.name) * (sort === "asc" ? 1 : -1)
    );
    return list;
  }, [people, search, sort]);

  const loadMore = async () => {
    if (!hasNext || loading) {
      console.log('LoadMore blocked:', { hasNext, loading });
      return;
    }
    
    try {
      const result = await fetchMore({
        variables: {
          first: 12,
          after: cursor,
        },
      });
      
      if (result.data?.allPeople) {
        const { edges, pageInfo } = result.data.allPeople;
        const newPeople = edges.map((e: any) => e.node) as Person[];
        console.log('Adding new people:', newPeople.length, 'hasNext:', pageInfo.hasNextPage);
        setPeople((prev) => [...prev, ...newPeople]);
        setCursor(pageInfo.endCursor);
        setHasNext(pageInfo.hasNextPage);
      }
    } catch (error) {
      console.error("Error loading more people:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          className="input p-1 rounded-lg"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search by name"
        />
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="sort">
            Sort
          </label>
          <select
            id="sort"
            className="select p-1 rounded-lg"
            value={sort}
            onChange={(e) => setSort(e.target.value as "asc" | "desc")}
          >
            <option value="asc">Name: A→ Z</option>
            <option value="desc">Name: Z→ A</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="card p-4 text-red-300">
          An error occurred while loading characters. Please try again.
        </div>
      )}

      {/* Grid (mobile-first cards) */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((person) => (
          <li key={person.id} className="card p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold leading-tight">
                {person.name}
              </h3>
              <span className="text-xs text-soft">
                {person.birthYear ?? "Unknown BY"}
              </span>
            </div>
            <p className="text-sm text-soft">
              {person.species?.name ?? "Human/Unknown"} •
              {person.homeworld?.name ?? "Unknown world"} •
              {person.filmConnection?.totalCount ?? 0} film(s)
            </p>
            <div className="mt-2">
              <Link
                className="btn w-full"
                href={`/characters/${encodeURIComponent(person.id)}`}
                aria-label={`View details for ${person.name}`}
              >
                View details
              </Link>
            </div>
          </li>
        ))}
      </ul>

       {/* Load more */}
       <div className="flex justify-center py-4">
         <button
           className="btn"
           onClick={loadMore}
           disabled={!hasNext || loading}
           aria-busy={loading}
         >
           {loading ? "Loading…" : hasNext ? "Load more" : "No more characters"}
         </button>
       </div>
    </div>
  );
}
