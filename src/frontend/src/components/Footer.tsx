import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Send, Tv, Twitter } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-sport-nav border-t border-sport-border mt-12">
      <div className="max-w-[1400px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Tv className="w-5 h-5 text-sport-green" />
              <span className="font-heading font-800 text-lg tracking-widest text-white uppercase">
                FOOTBALL LIVE
              </span>
            </div>
            <p className="text-sport-muted text-sm leading-relaxed">
              Watch live football matches, highlights, and replays for free in
              HD quality.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-sport-card border border-sport-border flex items-center justify-center text-sport-muted hover:text-white hover:border-sport-green transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Twitter"
                className="w-8 h-8 rounded-full bg-sport-card border border-sport-border flex items-center justify-center text-sport-muted hover:text-white hover:border-sport-green transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Telegram"
                className="w-8 h-8 rounded-full bg-sport-card border border-sport-border flex items-center justify-center text-sport-muted hover:text-white hover:border-sport-green transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-700 text-sm text-white uppercase tracking-widest">
              NAVIGATION
            </h4>
            {[
              "Home",
              "Live Matches",
              "Leagues",
              "Schedule",
              "Highlights",
              "News",
            ].map((link) => (
              <button
                key={link}
                type="button"
                className="text-sport-muted text-sm hover:text-sport-green transition-colors text-left"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Leagues */}
          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-700 text-sm text-white uppercase tracking-widest">
              LEAGUES
            </h4>
            {[
              "Premier League",
              "La Liga",
              "Champions League",
              "Serie A",
              "Bundesliga",
              "Ligue 1",
            ].map((league) => (
              <button
                key={league}
                type="button"
                className="text-sport-muted text-sm hover:text-sport-green transition-colors text-left"
              >
                {league}
              </button>
            ))}
          </div>

          {/* Subscribe */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-700 text-sm text-white uppercase tracking-widest">
              STAY UPDATED
            </h4>
            <p className="text-sport-muted text-sm">
              Get match alerts and updates delivered to your inbox.
            </p>
            <div className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-sport-card border-sport-border text-white placeholder:text-sport-muted focus-visible:ring-sport-green"
                data-ocid="footer.input"
              />
              <Button
                type="button"
                className="bg-sport-green hover:bg-sport-green/90 text-black font-heading font-700 tracking-widest uppercase text-xs w-full"
                data-ocid="footer.submit_button"
              >
                SUBSCRIBE
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-sport-border flex flex-col sm:flex-row items-center justify-between gap-3 text-sport-muted text-xs">
          <span>© {year} FOOTBALL LIVE. All rights reserved.</span>
          <span>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sport-green hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
