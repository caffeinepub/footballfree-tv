import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import type { Highlight } from "../backend";

const HIGHLIGHT_GRADIENTS = [
  "from-blue-900 to-blue-700",
  "from-red-900 to-red-700",
  "from-purple-900 to-purple-700",
  "from-emerald-900 to-emerald-700",
];

const HIGHLIGHT_ICONS = ["⚽", "🥅", "🏆", "🎯"];

interface HighlightsSectionProps {
  highlights: Highlight[];
  onPlay: (videoUrl: string, title: string) => void;
}

export function HighlightsSection({
  highlights,
  onPlay,
}: HighlightsSectionProps) {
  return (
    <section className="py-10 px-4 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading font-800 text-xl text-white uppercase tracking-widest green-slash">
          LATEST HIGHLIGHTS & REPLAYS
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous"
            className="w-7 h-7 flex items-center justify-center border border-sport-border text-sport-muted hover:text-white hover:border-sport-green transition-colors rounded-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="w-7 h-7 flex items-center justify-center border border-sport-border text-sport-muted hover:text-white hover:border-sport-green transition-colors rounded-sm"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {highlights.slice(0, 4).map((highlight, i) => (
          <motion.button
            key={highlight.id}
            type="button"
            className="group relative rounded-lg overflow-hidden aspect-video cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => onPlay(highlight.videoUrl, highlight.title)}
            data-ocid={`highlights.item.${i + 1}`}
          >
            {/* Thumbnail gradient bg */}
            <div
              className={`w-full h-full bg-gradient-to-br ${HIGHLIGHT_GRADIENTS[i % HIGHLIGHT_GRADIENTS.length]} flex items-center justify-center`}
            >
              <span className="text-4xl">
                {HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]}
              </span>
            </div>

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

            {/* Play button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/20 border-2 border-white/60 flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all">
                <svg
                  aria-hidden="true"
                  className="w-5 h-5 text-white fill-current ml-0.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Title */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2">
              <p className="text-white text-[10px] font-heading font-700 tracking-wider line-clamp-2 text-left">
                {highlight.title}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
