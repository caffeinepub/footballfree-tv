import { motion } from "motion/react";
import { useState } from "react";
import type { Match } from "./backend";
import { AdBanner } from "./components/AdBanner";
import { AdminPanel } from "./components/AdminPanel";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HighlightsSection } from "./components/HighlightsSection";
import { MatchGrid } from "./components/MatchGrid";
import { Navbar } from "./components/Navbar";
import { ScheduleSidebar } from "./components/ScheduleSidebar";
import { VideoModal } from "./components/VideoModal";
import {
  useHighlights,
  useLiveMatches,
  useMatches,
  useUpcomingMatches,
} from "./hooks/useQueries";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [watchMatch, setWatchMatch] = useState<Match | null>(null);
  const [highlightVideo, setHighlightVideo] = useState<{
    url: string;
    title: string;
  } | null>(null);
  const [selectedSidebarMatch, setSelectedSidebarMatch] =
    useState<Match | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);

  const { data: matches = [] } = useMatches();
  const { data: highlights = [] } = useHighlights();
  const liveMatches = useLiveMatches();
  const upcomingMatches = useUpcomingMatches();

  const featuredMatch = liveMatches[0] ?? matches[0] ?? null;

  const handleWatchLive = (match: Match) => {
    setWatchMatch(match);
    setHighlightVideo(null);
  };

  const handlePlayHighlight = (url: string, title: string) => {
    setHighlightVideo({ url, title });
    setWatchMatch(null);
  };

  const handleCloseModal = () => {
    setWatchMatch(null);
    setHighlightVideo(null);
  };

  const handleScrollToHighlights = () => {
    document
      .getElementById("highlights")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  if (showAdmin) {
    return <AdminPanel onClose={() => setShowAdmin(false)} />;
  }

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAdminClick={() => setShowAdmin(true)}
      />

      {/* Push content below fixed header */}
      <div className="pt-16">
        {/* Leaderboard ad below navbar */}
        <div className="max-w-[1400px] mx-auto px-4 pt-3">
          <AdBanner slot="leaderboard" data-ocid="ads.leaderboard.panel" />
        </div>

        {/* Hero */}
        <HeroSection
          match={featuredMatch}
          onWatchLive={handleWatchLive}
          onHighlights={handleScrollToHighlights}
        />

        {/* Main content */}
        <motion.main
          className="max-w-[1400px] mx-auto px-4 py-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 flex flex-col gap-6">
              <MatchGrid
                matches={matches}
                searchQuery={searchQuery}
                onWatch={handleWatchLive}
              />
              {/* Rectangle ad between MatchGrid and Sidebar (mobile: inline) */}
              <AdBanner slot="rectangle" className="lg:hidden" />
            </div>
            <div className="flex flex-col gap-6">
              <ScheduleSidebar
                upcomingMatches={upcomingMatches}
                selectedMatch={selectedSidebarMatch ?? featuredMatch}
                onSelectMatch={(m) => {
                  setSelectedSidebarMatch(m);
                  handleWatchLive(m);
                }}
              />
              {/* Skyscraper ad at bottom of sidebar */}
              <AdBanner slot="skyscraper" className="hidden lg:flex" />
            </div>
            {/* Rectangle ad on desktop between grid and sidebar */}
            <div className="hidden lg:block w-[300px] shrink-0">
              <AdBanner slot="rectangle" />
            </div>
          </div>
        </motion.main>

        {/* Highlights */}
        <div id="highlights" className="border-t border-sport-border">
          <HighlightsSection
            highlights={highlights}
            onPlay={handlePlayHighlight}
          />
        </div>

        <Footer />
      </div>

      {/* Video Modal */}
      <VideoModal
        match={watchMatch}
        videoUrl={highlightVideo?.url}
        title={highlightVideo?.title}
        onClose={handleCloseModal}
      />
    </div>
  );
}
