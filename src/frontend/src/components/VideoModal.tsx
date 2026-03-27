import { Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Match } from "../backend";

interface VideoModalProps {
  match: Match | null;
  videoUrl?: string;
  title?: string;
  onClose: () => void;
}

export function VideoModal({
  match,
  videoUrl,
  title,
  onClose,
}: VideoModalProps) {
  const isOpen = !!(match || videoUrl);
  const streamUrl =
    videoUrl ?? match?.streamUrl ?? "https://www.youtube.com/embed/tNkZsRW7h2c";
  const displayTitle =
    title ??
    (match ? `${match.homeTeam} VS ${match.awayTeam}` : "MATCH STREAM");
  const league = match?.league ?? "";
  const homeScore = match ? Number(match.homeScore) : null;
  const awayScore = match ? Number(match.awayScore) : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/90" />

          <motion.div
            className="relative z-10 w-full max-w-5xl mx-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="bg-sport-nav border border-sport-border border-b-0 rounded-t-lg px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {match?.status === "live" && (
                  <div className="flex items-center gap-1.5 bg-sport-green/20 border border-sport-green/40 rounded-full px-2.5 py-0.5">
                    <span className="w-2 h-2 bg-sport-green rounded-full live-pulse" />
                    <span className="text-sport-green text-[10px] font-heading font-700 tracking-widest">
                      LIVE
                    </span>
                  </div>
                )}
                {league && (
                  <span className="text-sport-muted text-xs font-heading tracking-widest uppercase">
                    {league}
                  </span>
                )}
                <span className="text-white font-heading font-700 text-sm tracking-wider uppercase">
                  {displayTitle}
                </span>
                {homeScore !== null && awayScore !== null && (
                  <span className="text-sport-green font-heading font-800 text-sm">
                    {homeScore} – {awayScore}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Fullscreen"
                  className="text-sport-muted hover:text-white transition-colors"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sport-muted hover:text-white transition-colors"
                  data-ocid="video.close_button"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Video player */}
            <div className="aspect-video bg-black border border-sport-border border-t-0 rounded-b-lg overflow-hidden">
              <iframe
                src={streamUrl}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title={displayTitle}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
