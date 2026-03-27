import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, LogIn, Shield, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Match } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useMatches, useUpdateMatch } from "../hooks/useQueries";

interface AdminPanelProps {
  onClose: () => void;
}

export function AdminPanel({ onClose }: AdminPanelProps) {
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const isAuthenticated = !!identity;

  const { data: matches = [], isLoading } = useMatches();
  const updateMatch = useUpdateMatch();
  const [streamUrls, setStreamUrls] = useState<Record<string, string>>({});

  const getStreamUrl = (match: Match) =>
    streamUrls[match.id] ?? match.streamUrl;

  const handleSave = async (match: Match) => {
    const newUrl = streamUrls[match.id];
    if (newUrl === undefined) {
      toast.info("No changes to save");
      return;
    }
    await updateMatch.mutateAsync(
      { ...match, streamUrl: newUrl },
      {
        onSuccess: () =>
          toast.success(
            `Stream URL saved for ${match.homeTeam} vs ${match.awayTeam}`,
          ),
        onError: () => toast.error("Failed to save stream URL"),
      },
    );
  };

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Header */}
      <div className="bg-sport-nav border-b border-sport-border px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-sport-green" />
          <span className="font-heading font-800 text-lg tracking-widest text-white uppercase">
            Admin Panel
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-sport-muted hover:text-white transition-colors"
          data-ocid="admin.close_button"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 py-10">
        {!isAuthenticated ? (
          /* Login Gate */
          <div
            className="flex flex-col items-center justify-center py-24 gap-6"
            data-ocid="admin.dialog"
          >
            <Shield className="w-16 h-16 text-sport-green/50" />
            <div className="text-center">
              <h2 className="font-heading text-2xl font-700 text-white tracking-widest uppercase mb-2">
                Admin Access Required
              </h2>
              <p className="text-sport-muted text-sm">
                Login to manage match stream URLs
              </p>
            </div>
            <Button
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              className="bg-sport-green hover:bg-sport-green/90 text-black font-heading font-700 tracking-wider uppercase"
              data-ocid="admin.primary_button"
            >
              {isLoggingIn ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4 mr-2" />
              )}
              {isLoggingIn ? "Logging in..." : "Login to Continue"}
            </Button>
          </div>
        ) : (
          /* Admin Content */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-700 text-white tracking-widest uppercase">
                Manage Stream URLs
              </h2>
              <div className="flex items-center gap-3">
                <span className="text-sport-muted text-xs">
                  {identity.getPrincipal().toString().slice(0, 12)}...
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={clear}
                  className="border-sport-border text-sport-muted hover:text-white text-xs"
                  data-ocid="admin.secondary_button"
                >
                  Logout
                </Button>
              </div>
            </div>

            {isLoading ? (
              <div
                className="flex justify-center py-12"
                data-ocid="admin.loading_state"
              >
                <Loader2 className="w-8 h-8 animate-spin text-sport-green" />
              </div>
            ) : (
              <div
                className="rounded-md border border-sport-border overflow-hidden"
                data-ocid="admin.table"
              >
                <Table>
                  <TableHeader>
                    <TableRow className="border-sport-border hover:bg-transparent">
                      <TableHead className="text-sport-muted font-heading tracking-widest uppercase text-xs">
                        Match
                      </TableHead>
                      <TableHead className="text-sport-muted font-heading tracking-widest uppercase text-xs">
                        League
                      </TableHead>
                      <TableHead className="text-sport-muted font-heading tracking-widest uppercase text-xs">
                        Status
                      </TableHead>
                      <TableHead className="text-sport-muted font-heading tracking-widest uppercase text-xs">
                        Stream URL
                      </TableHead>
                      <TableHead className="w-20" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {matches.length === 0 ? (
                      <TableRow data-ocid="admin.empty_state">
                        <TableCell
                          colSpan={5}
                          className="text-center text-sport-muted py-10"
                        >
                          No matches found
                        </TableCell>
                      </TableRow>
                    ) : (
                      matches.map((match, idx) => (
                        <TableRow
                          key={match.id}
                          className="border-sport-border hover:bg-sport-card/50"
                          data-ocid={`admin.row.item.${idx + 1}`}
                        >
                          <TableCell className="text-white font-medium text-sm">
                            {match.homeTeam}{" "}
                            <span className="text-sport-muted">vs</span>{" "}
                            {match.awayTeam}
                          </TableCell>
                          <TableCell className="text-sport-muted text-xs">
                            {match.league}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`text-xs font-heading font-700 tracking-widest uppercase px-2 py-0.5 rounded-full ${
                                match.status === "live"
                                  ? "bg-sport-orange/20 text-sport-orange"
                                  : match.status === "upcoming"
                                    ? "bg-primary/20 text-sport-green"
                                    : "bg-muted/40 text-sport-muted"
                              }`}
                            >
                              {match.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Input
                              className="h-8 bg-sport-card border-sport-border text-white text-xs placeholder:text-sport-muted focus-visible:ring-sport-green"
                              placeholder="https://...embed URL"
                              value={getStreamUrl(match)}
                              onChange={(e) =>
                                setStreamUrls((prev) => ({
                                  ...prev,
                                  [match.id]: e.target.value,
                                }))
                              }
                              data-ocid="admin.input"
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              onClick={() => handleSave(match)}
                              disabled={updateMatch.isPending}
                              className="bg-sport-green hover:bg-sport-green/90 text-black font-heading font-700 text-xs h-8"
                              data-ocid="admin.save_button"
                            >
                              {updateMatch.isPending ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              ) : (
                                "Save"
                              )}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
