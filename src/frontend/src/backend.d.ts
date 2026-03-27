import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Match {
    id: string;
    matchTime: bigint;
    status: string;
    thumbnailUrl: string;
    homeTeam: string;
    league: string;
    homeScore: bigint;
    awayTeam: string;
    awayScore: bigint;
    streamUrl: string;
    isHighlight: boolean;
}
export interface Highlight {
    id: string;
    title: string;
    thumbnailUrl: string;
    matchId: string;
    videoUrl: string;
}
export interface backendInterface {
    addHighlight(highlight: Highlight): Promise<void>;
    addMatch(match: Match): Promise<void>;
    getHighlights(): Promise<Array<Highlight>>;
    getLiveMatches(): Promise<Array<Match>>;
    getMatch(id: string): Promise<Match>;
    getMatches(): Promise<Array<Match>>;
    getMatchesByLeague(league: string): Promise<Array<Match>>;
    getUpcomingMatches(): Promise<Array<Match>>;
    seed(): Promise<void>;
    updateMatch(match: Match): Promise<void>;
    updateScore(matchId: string, homeScore: bigint, awayScore: bigint): Promise<void>;
    updateStatus(matchId: string, status: string): Promise<void>;
}
