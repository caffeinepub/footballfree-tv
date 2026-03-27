import type { Match } from "../backend";
import { TEAM_BADGES } from "../data/sampleData";

interface ScheduleSidebarProps {
  upcomingMatches: Match[];
  selectedMatch: Match | null;
  onSelectMatch: (match: Match) => void;
}

export function ScheduleSidebar({
  upcomingMatches,
  selectedMatch,
  onSelectMatch,
}: ScheduleSidebarProps) {
  return (
    <aside className="w-full lg:w-80 xl:w-96 flex flex-col gap-5">
      {/* Featured video player */}
      <div className="bg-sport-card border border-sport-border rounded-lg overflow-hidden">
        <button
          type="button"
          className="relative w-full aspect-video bg-sport-navy flex items-center justify-center cursor-pointer group"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.12 0.04 245) 0%, oklch(0.16 0.06 220) 100%)",
          }}
          onClick={() => selectedMatch && onSelectMatch(selectedMatch)}
          aria-label={
            selectedMatch
              ? `Watch ${selectedMatch.homeTeam} vs ${selectedMatch.awayTeam}`
              : "Select a match"
          }
        >
          {selectedMatch ? (
            <>
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-sport-green/20 border-2 border-sport-green flex items-center justify-center mb-3 mx-auto group-hover:bg-sport-green/30 transition-colors">
                  <svg
                    aria-hidden="true"
                    className="w-6 h-6 text-sport-green fill-current ml-1"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-white font-heading font-700 text-sm tracking-wider">
                  {selectedMatch.homeTeam} vs {selectedMatch.awayTeam}
                </p>
                <p className="text-sport-muted text-xs mt-1 tracking-widest">
                  CLICK TO WATCH
                </p>
              </div>
              {selectedMatch.status === "live" && (
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-sport-green/20 border border-sport-green/40 rounded-full px-2 py-0.5">
                  <span className="w-1.5 h-1.5 bg-sport-green rounded-full live-pulse" />
                  <span className="text-sport-green text-[10px] font-heading font-700 tracking-widest">
                    LIVE
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="text-center">
              <span className="text-4xl">⚽</span>
              <p className="text-sport-muted text-xs mt-2 font-heading tracking-widest">
                SELECT A MATCH
              </p>
            </div>
          )}
        </button>

        {/* Control strip */}
        <div className="px-3 py-2 flex items-center justify-between border-t border-sport-border">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Play"
              className="text-sport-muted hover:text-white transition-colors"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <div className="flex-1 w-24 h-1 bg-sport-border rounded-full">
              <div className="h-full w-1/3 bg-sport-green rounded-full" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Volume"
              className="text-sport-muted hover:text-white transition-colors"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Fullscreen"
              className="text-sport-muted hover:text-white transition-colors"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Schedule */}
      <div className="bg-sport-card border border-sport-border rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-sport-border">
          <h3 className="font-heading font-800 text-sm text-white uppercase tracking-widest green-slash">
            UPCOMING SCHEDULE
          </h3>
        </div>
        <div className="divide-y divide-sport-border">
          {upcomingMatches.slice(0, 5).map((match, i) => {
            const matchTime = new Date(Number(match.matchTime));
            const day = matchTime.toLocaleDateString([], {
              weekday: "short",
              month: "short",
              day: "numeric",
            });
            const time = matchTime.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });
            return (
              <div
                key={match.id}
                className="flex items-center gap-3 px-4 py-3"
                data-ocid={`schedule.item.${i + 1}`}
              >
                <div className="flex-shrink-0 w-16 text-right">
                  <div className="text-sport-green text-[10px] font-heading font-700 tracking-wider">
                    {day}
                  </div>
                  <div className="text-white text-xs font-heading font-700">
                    {time}
                  </div>
                </div>
                <div className="flex-1 flex items-center gap-2 min-w-0">
                  <span className="text-sm">
                    {TEAM_BADGES[match.homeTeam] ?? "⚽"}
                  </span>
                  <span className="text-white text-xs font-heading font-700 tracking-wider truncate flex-1">
                    {match.homeTeam}
                  </span>
                  <span className="text-sport-muted text-[10px] font-heading font-700 tracking-wider flex-shrink-0">
                    VS
                  </span>
                  <span className="text-white text-xs font-heading font-700 tracking-wider truncate flex-1 text-right">
                    {match.awayTeam}
                  </span>
                  <span className="text-sm">
                    {TEAM_BADGES[match.awayTeam] ?? "⚽"}
                  </span>
                </div>
              </div>
            );
          })}
          {upcomingMatches.length === 0 && (
            <div
              className="px-4 py-8 text-center text-sport-muted"
              data-ocid="schedule.empty_state"
            >
              <span className="text-xs font-heading tracking-widest uppercase">
                No upcoming matches
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
