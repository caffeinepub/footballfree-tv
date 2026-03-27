import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import type { Match } from "../backend";
import { LEAGUE_COLORS, TEAM_BADGES } from "../data/sampleData";

interface MatchCardProps {
  match: Match;
  onWatch: (match: Match) => void;
  index: number;
}

export function MatchCard({ match, onWatch, index }: MatchCardProps) {
  const isLive = match.status === "live";
  const badgeHome = TEAM_BADGES[match.homeTeam] ?? "⚽";
  const badgeAway = TEAM_BADGES[match.awayTeam] ?? "⚽";
  const leagueColor = LEAGUE_COLORS[match.league] ?? "bg-gray-600";

  const matchTime = new Date(Number(match.matchTime));
  const timeStr = isLive
    ? "LIVE NOW"
    : matchTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <article
      className="bg-sport-card border border-sport-border rounded-lg overflow-hidden match-card-hover"
      data-ocid={`matches.item.${index}`}
    >
      {/* Card top bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-sport-border">
        <span
          className={`text-white text-[10px] font-heading font-700 tracking-widest px-2 py-0.5 rounded ${leagueColor}`}
        >
          {match.league}
        </span>
        {isLive ? (
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-sport-green rounded-full live-pulse" />
            <span className="text-sport-green text-[10px] font-heading font-700 tracking-widest">
              LIVE
            </span>
          </div>
        ) : (
          <span className="text-sport-muted text-[10px] font-heading tracking-wider">
            {timeStr}
          </span>
        )}
      </div>

      {/* Teams + Score */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between gap-2">
          {/* Home */}
          <div className="flex flex-col items-center gap-1 flex-1">
            <span className="text-xl">{badgeHome}</span>
            <span className="text-white text-xs font-heading font-700 tracking-wider text-center leading-tight">
              {match.homeTeam}
            </span>
          </div>

          {/* Score / VS */}
          <div className="flex-shrink-0 flex flex-col items-center">
            {isLive ? (
              <div className="bg-background border border-sport-border rounded px-3 py-1">
                <span className="text-white font-heading font-900 text-xl tracking-wider">
                  {Number(match.homeScore)} – {Number(match.awayScore)}
                </span>
              </div>
            ) : (
              <span className="text-sport-muted font-heading font-700 text-lg tracking-widest">
                VS
              </span>
            )}
          </div>

          {/* Away */}
          <div className="flex flex-col items-center gap-1 flex-1">
            <span className="text-xl">{badgeAway}</span>
            <span className="text-white text-xs font-heading font-700 tracking-wider text-center leading-tight">
              {match.awayTeam}
            </span>
          </div>
        </div>
      </div>

      {/* Watch button */}
      <div className="px-4 pb-4">
        {isLive ? (
          <Button
            size="sm"
            className="w-full bg-sport-green hover:bg-sport-green/90 text-black font-heading font-700 tracking-widest uppercase text-xs"
            onClick={() => onWatch(match)}
            data-ocid={`matches.button.${index}`}
          >
            <Play className="w-3 h-3 mr-1.5 fill-black" />
            WATCH NOW
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="w-full border-sport-border text-sport-muted hover:text-white hover:bg-muted font-heading font-700 tracking-widest uppercase text-xs"
            disabled
            data-ocid={`matches.button.${index}`}
          >
            SET REMINDER
          </Button>
        )}
      </div>
    </article>
  );
}
