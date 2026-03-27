import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { Match } from "../backend";
import { MatchCard } from "./MatchCard";

type Filter = "live" | "all" | "upcoming";

interface MatchGridProps {
  matches: Match[];
  searchQuery: string;
  onWatch: (match: Match) => void;
}

export function MatchGrid({ matches, searchQuery, onWatch }: MatchGridProps) {
  const [filter, setFilter] = useState<Filter>("live");
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 4;

  const filtered = matches.filter((m) => {
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "live"
          ? m.status === "live"
          : m.status === "upcoming";
    const matchesSearch =
      !searchQuery ||
      m.homeTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.awayTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.league.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="flex-1">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-heading font-800 text-xl text-white uppercase tracking-widest green-slash">
          LIVE MATCHES
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous page"
            className="w-7 h-7 flex items-center justify-center border border-sport-border text-sport-muted hover:text-white hover:border-sport-green transition-colors rounded-sm disabled:opacity-40"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            data-ocid="matches.pagination_prev"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next page"
            className="w-7 h-7 flex items-center justify-center border border-sport-border text-sport-muted hover:text-white hover:border-sport-green transition-colors rounded-sm disabled:opacity-40"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            data-ocid="matches.pagination_next"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <Tabs
        value={filter}
        onValueChange={(v) => {
          setFilter(v as Filter);
          setPage(0);
        }}
        className="mb-5"
      >
        <TabsList className="bg-sport-card border border-sport-border">
          <TabsTrigger
            value="live"
            className="font-heading font-700 tracking-widest text-xs uppercase data-[state=active]:bg-sport-green data-[state=active]:text-black"
            data-ocid="matches.tab"
          >
            LIVE
          </TabsTrigger>
          <TabsTrigger
            value="all"
            className="font-heading font-700 tracking-widest text-xs uppercase data-[state=active]:bg-sport-green data-[state=active]:text-black"
            data-ocid="matches.tab"
          >
            ALL
          </TabsTrigger>
          <TabsTrigger
            value="upcoming"
            className="font-heading font-700 tracking-widest text-xs uppercase data-[state=active]:bg-sport-green data-[state=active]:text-black"
            data-ocid="matches.tab"
          >
            UPCOMING
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {paged.length === 0 ? (
        <div
          className="col-span-2 flex flex-col items-center justify-center py-16 text-sport-muted"
          data-ocid="matches.empty_state"
        >
          <span className="text-4xl mb-3">⚽</span>
          <span className="font-heading font-700 tracking-widest uppercase text-sm">
            NO MATCHES FOUND
          </span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {paged.map((match, i) => (
            <MatchCard
              key={match.id}
              match={match}
              onWatch={onWatch}
              index={i + 1}
            />
          ))}
        </div>
      )}
    </section>
  );
}
