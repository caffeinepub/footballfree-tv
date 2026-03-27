import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogIn, LogOut, Menu, Search, Settings, Tv, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useLiveMatches } from "../hooks/useQueries";

const NAV_LINKS = ["HOME", "LIVE", "LEAGUES", "SCHEDULE", "NEWS"];

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onAdminClick: () => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  onAdminClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const liveMatches = useLiveMatches();
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-sport-nav border-b border-sport-border"
      style={{ backdropFilter: "blur(12px)" }}
    >
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center gap-4">
        {/* Brand */}
        <div
          className="flex items-center gap-2 flex-shrink-0"
          data-ocid="nav.link"
        >
          <Tv className="w-6 h-6 text-sport-green" />
          <span className="font-heading font-800 text-xl tracking-widest text-white uppercase">
            FOOTBALL LIVE
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-6">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              className="px-3 py-1.5 text-xs font-heading font-700 tracking-widest text-sport-muted hover:text-white transition-colors"
              data-ocid="nav.link"
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search */}
        <div className="hidden md:flex items-center relative">
          <Search className="absolute left-3 w-4 h-4 text-sport-muted" />
          <Input
            className="pl-9 h-9 w-48 bg-sport-card border-sport-border text-sm text-white placeholder:text-sport-muted focus-visible:ring-sport-green"
            placeholder="Search matches..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            data-ocid="nav.search_input"
          />
        </div>

        {/* Live pill */}
        {liveMatches.length > 0 && (
          <div className="hidden sm:flex items-center gap-1.5 bg-sport-orange/20 border border-sport-orange/40 rounded-full px-3 py-1">
            <span className="w-2 h-2 bg-sport-orange rounded-full live-pulse" />
            <span className="text-sport-orange text-xs font-heading font-700 tracking-widest">
              LIVE {liveMatches.length}
            </span>
          </div>
        )}

        {/* Admin button */}
        <button
          type="button"
          onClick={onAdminClick}
          className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs font-heading font-700 tracking-widest text-sport-muted hover:text-white transition-colors border border-sport-border rounded-sm"
          data-ocid="nav.link"
        >
          <Settings className="w-3.5 h-3.5" />
          ADMIN
        </button>

        {/* Sign In / Sign Out */}
        {isAuthenticated ? (
          <Button
            size="sm"
            type="button"
            onClick={clear}
            className="hidden sm:flex bg-sport-btn-dark hover:bg-sport-border text-white font-heading font-700 tracking-wider text-xs uppercase border border-sport-border"
            data-ocid="nav.button"
          >
            <LogOut className="w-4 h-4 mr-1" />
            LOGOUT
          </Button>
        ) : (
          <Button
            size="sm"
            type="button"
            onClick={login}
            disabled={isLoggingIn}
            className="hidden sm:flex bg-sport-green hover:bg-sport-green/90 text-black font-heading font-700 tracking-wider text-xs uppercase"
            data-ocid="nav.button"
          >
            <LogIn className="w-4 h-4 mr-1" />
            {isLoggingIn ? "..." : "SIGN IN"}
          </Button>
        )}

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          className="lg:hidden text-white"
          onClick={() => setMobileOpen((o) => !o)}
          data-ocid="nav.toggle"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-sport-nav border-t border-sport-border px-4 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              className="text-left text-sm font-heading font-700 tracking-widest text-sport-muted hover:text-white py-1"
              onClick={() => setMobileOpen(false)}
              data-ocid="nav.link"
            >
              {link}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onAdminClick();
              setMobileOpen(false);
            }}
            className="text-left text-sm font-heading font-700 tracking-widest text-sport-muted hover:text-white py-1"
            data-ocid="nav.link"
          >
            ADMIN
          </button>
          <div className="flex items-center relative mt-2">
            <Search className="absolute left-3 w-4 h-4 text-sport-muted" />
            <Input
              className="pl-9 h-9 w-full bg-sport-card border-sport-border text-sm"
              placeholder="Search matches..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              data-ocid="nav.search_input"
            />
          </div>
        </div>
      )}
    </header>
  );
}
