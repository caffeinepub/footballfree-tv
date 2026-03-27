import { Button } from "@/components/ui/button";
import { Film, Play } from "lucide-react";
import { motion } from "motion/react";
import type { Match } from "../backend";
import { TEAM_BADGES } from "../data/sampleData";

interface HeroSectionProps {
  match: Match | null;
  onWatchLive: (match: Match) => void;
  onHighlights: () => void;
}

export function HeroSection({
  match,
  onWatchLive,
  onHighlights,
}: HeroSectionProps) {
  if (!match) return null;

  const badge = (team: string) => TEAM_BADGES[team] ?? "⚽";

  return (
    <section
      className="relative w-full min-h-[580px] flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.10 0.04 265) 0%, oklch(0.14 0.05 245) 40%, oklch(0.09 0.02 200) 100%)",
      }}
    >
      {/* Stadium atmospheric layers */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% 100%, oklch(0.45 0.15 145 / 0.12) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 40%, oklch(0.25 0.08 245 / 0.3) 0%, transparent 60%)",
        }}
      />
      {/* Grid lines effect */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center px-4 py-16 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* League label */}
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="h-px w-8 bg-sport-green" />
            <span className="text-sport-green text-xs font-heading font-700 tracking-[0.3em] uppercase">
              {match.league}
            </span>
            <span className="h-px w-8 bg-sport-green" />
          </div>

          {/* Headline */}
          <h1 className="font-heading font-900 text-5xl md:text-7xl text-white uppercase tracking-tight leading-none mb-6">
            LIVE NOW:
            <br />
            <span className="text-sport-green">
              {match.homeTeam.split(" ")[0]}
            </span>
            {" VS "}
            <span className="text-white">{match.awayTeam.split(" ")[0]}</span>
          </h1>

          {/* Teams + Score row */}
          <div className="flex items-center justify-center gap-4 md:gap-8 mb-6">
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">{badge(match.homeTeam)}</span>
              <span className="text-white font-heading font-700 text-sm tracking-widest">
                {match.homeTeam}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-sport-card border border-sport-border px-5 py-2 rounded">
                <span className="text-white font-heading font-900 text-3xl md:text-4xl tracking-wider">
                  {Number(match.homeScore)} – {Number(match.awayScore)}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1.5 bg-sport-green/20 border border-sport-green/40 rounded-full px-3 py-0.5">
                <span className="w-2 h-2 bg-sport-green rounded-full live-pulse" />
                <span className="text-sport-green text-xs font-heading font-700 tracking-widest">
                  LIVE
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">{badge(match.awayTeam)}</span>
              <span className="text-white font-heading font-700 text-sm tracking-widest">
                {match.awayTeam}
              </span>
            </div>
          </div>

          <p className="text-sport-muted text-sm font-heading tracking-[0.25em] uppercase mb-8">
            STREAMING NOW IN HD • FREE
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              className="bg-sport-green hover:bg-sport-green/90 text-black font-heading font-800 tracking-widest uppercase text-sm px-8 shadow-glow"
              onClick={() => onWatchLive(match)}
              data-ocid="hero.primary_button"
            >
              <Play className="w-4 h-4 mr-2 fill-black" />
              WATCH LIVE
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-sport-btn-dark border-sport-border text-white hover:bg-muted hover:text-white font-heading font-700 tracking-widest uppercase text-sm px-8"
              onClick={onHighlights}
              data-ocid="hero.secondary_button"
            >
              <Film className="w-4 h-4 mr-2" />
              HIGHLIGHTS
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
