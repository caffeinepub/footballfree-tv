import Text "mo:core/Text";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type Match = {
    id : Text;
    homeTeam : Text;
    awayTeam : Text;
    league : Text;
    matchTime : Int;
    homeScore : Nat;
    awayScore : Nat;
    status : Text;
    streamUrl : Text;
    thumbnailUrl : Text;
    isHighlight : Bool;
  };

  type Highlight = {
    id : Text;
    title : Text;
    matchId : Text;
    videoUrl : Text;
    thumbnailUrl : Text;
  };

  module Match {
    public func compareByMatchTime(match1 : Match, match2 : Match) : Order.Order {
      Int.compare(match1.matchTime, match2.matchTime);
    };
  };

  let matches = Map.empty<Text, Match>();
  let highlights = Map.empty<Text, Highlight>();

  public shared ({ caller }) func seed() : async () {
    let currentTime = 1_717_120_790; // Example current timestamp

    let sampleMatches = [
      {
        id = "match1";
        homeTeam = "Manchester United";
        awayTeam = "Arsenal";
        league = "Premier League";
        matchTime = currentTime + 1800;
        homeScore = 0;
        awayScore = 0;
        status = "upcoming";
        streamUrl = "https://stream1.com";
        thumbnailUrl = "https://thumb1.com";
        isHighlight = false;
      },
      {
        id = "match2";
        homeTeam = "Real Madrid";
        awayTeam = "Barcelona";
        league = "La Liga";
        matchTime = currentTime - 3600;
        homeScore = 2;
        awayScore = 2;
        status = "finished";
        streamUrl = "https://stream2.com";
        thumbnailUrl = "https://thumb2.com";
        isHighlight = false;
      },
      {
        id = "match3";
        homeTeam = "Liverpool";
        awayTeam = "Chelsea";
        league = "Premier League";
        matchTime = currentTime + 7200;
        homeScore = 0;
        awayScore = 0;
        status = "upcoming";
        streamUrl = "https://stream3.com";
        thumbnailUrl = "https://thumb3.com";
        isHighlight = false;
      },
      {
        id = "match4";
        homeTeam = "Juventus";
        awayTeam = "Inter Milan";
        league = "Serie A";
        matchTime = currentTime - 1800;
        homeScore = 1;
        awayScore = 1;
        status = "live";
        streamUrl = "https://stream4.com";
        thumbnailUrl = "https://thumb4.com";
        isHighlight = false;
      },
      {
        id = "match5";
        homeTeam = "Bayern Munich";
        awayTeam = "Borussia Dortmund";
        league = "Champions League";
        matchTime = currentTime - 5400;
        homeScore = 3;
        awayScore = 1;
        status = "finished";
        streamUrl = "https://stream5.com";
        thumbnailUrl = "https://thumb5.com";
        isHighlight = true;
      },
      {
        id = "match6";
        homeTeam = "Atletico Madrid";
        awayTeam = "Sevilla";
        league = "La Liga";
        matchTime = currentTime + 3600;
        homeScore = 0;
        awayScore = 0;
        status = "upcoming";
        streamUrl = "https://stream6.com";
        thumbnailUrl = "https://thumb6.com";
        isHighlight = false;
      },
    ];

    let sampleHighlights = [
      {
        id = "highlight1";
        title = "Real Madrid vs Barcelona Highlights";
        matchId = "match2";
        videoUrl = "https://highlight1.com";
        thumbnailUrl = "https://thumb_hl1.com";
      },
      {
        id = "highlight2";
        title = "Bayern Munich vs Dortmund Champions League Highlights";
        matchId = "match5";
        videoUrl = "https://highlight2.com";
        thumbnailUrl = "https://thumb_hl2.com";
      },
    ];

    for (m in sampleMatches.values()) {
      matches.add(m.id, m);
    };
    for (h in sampleHighlights.values()) {
      highlights.add(h.id, h);
    };
  };

  // Match CRUD
  public query ({ caller }) func getMatches() : async [Match] {
    matches.values().toArray().sort(Match.compareByMatchTime);
  };

  public query ({ caller }) func getMatch(id : Text) : async Match {
    switch (matches.get(id)) {
      case (null) { Runtime.trap("Match not found") };
      case (?match) { match };
    };
  };

  public shared ({ caller }) func addMatch(match : Match) : async () {
    matches.add(match.id, match);
  };

  public shared ({ caller }) func updateMatch(match : Match) : async () {
    if (not matches.containsKey(match.id)) {
      Runtime.trap("Match not found");
    };
    matches.add(match.id, match);
  };

  public shared ({ caller }) func updateScore(matchId : Text, homeScore : Nat, awayScore : Nat) : async () {
    switch (matches.get(matchId)) {
      case (null) { Runtime.trap("Match not found") };
      case (?match) {
        let updatedMatch = {
          match with
          homeScore;
          awayScore;
        };
        matches.add(matchId, updatedMatch);
      };
    };
  };

  public shared ({ caller }) func updateStatus(matchId : Text, status : Text) : async () {
    switch (matches.get(matchId)) {
      case (null) { Runtime.trap("Match not found") };
      case (?match) {
        let updatedMatch = {
          match with
          status;
        };
        matches.add(matchId, updatedMatch);
      };
    };
  };

  // Highlights
  public query ({ caller }) func getHighlights() : async [Highlight] {
    highlights.values().toArray();
  };

  public shared ({ caller }) func addHighlight(highlight : Highlight) : async () {
    highlights.add(highlight.id, highlight);
  };

  public query ({ caller }) func getUpcomingMatches() : async [Match] {
    matches.values().toArray().filter(func(m) { m.status == "upcoming" }).sort(Match.compareByMatchTime);
  };

  public query ({ caller }) func getLiveMatches() : async [Match] {
    matches.values().toArray().filter(func(m) { m.status == "live" }).sort(Match.compareByMatchTime);
  };

  public query ({ caller }) func getMatchesByLeague(league : Text) : async [Match] {
    matches.values().toArray().filter(func(m) { m.league == league }).sort(Match.compareByMatchTime);
  };
};
