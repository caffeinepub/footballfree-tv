import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Highlight, Match } from "../backend";
import { SAMPLE_HIGHLIGHTS, SAMPLE_MATCHES } from "../data/sampleData";
import { useActor } from "./useActor";

export function useMatches() {
  const { actor, isFetching } = useActor();
  return useQuery<Match[]>({
    queryKey: ["matches"],
    queryFn: async () => {
      if (!actor) return SAMPLE_MATCHES;
      try {
        const matches = await actor.getMatches();
        return matches.length > 0 ? matches : SAMPLE_MATCHES;
      } catch {
        return SAMPLE_MATCHES;
      }
    },
    enabled: !isFetching,
    initialData: SAMPLE_MATCHES,
  });
}

export function useLiveMatches() {
  const { data: matches } = useMatches();
  return (matches ?? []).filter((m) => m.status === "live");
}

export function useUpcomingMatches() {
  const { data: matches } = useMatches();
  return (matches ?? []).filter((m) => m.status === "upcoming");
}

export function useHighlights() {
  const { actor, isFetching } = useActor();
  return useQuery<Highlight[]>({
    queryKey: ["highlights"],
    queryFn: async () => {
      if (!actor) return SAMPLE_HIGHLIGHTS;
      try {
        const highlights = await actor.getHighlights();
        return highlights.length > 0 ? highlights : SAMPLE_HIGHLIGHTS;
      } catch {
        return SAMPLE_HIGHLIGHTS;
      }
    },
    enabled: !isFetching,
    initialData: SAMPLE_HIGHLIGHTS,
  });
}

export function useSeedData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      await actor.seed();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["matches"] });
      queryClient.invalidateQueries({ queryKey: ["highlights"] });
    },
  });
}

export function useUpdateMatch() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (match: Match) => {
      if (!actor) throw new Error("No actor");
      await actor.updateMatch(match);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["matches"] });
    },
  });
}
