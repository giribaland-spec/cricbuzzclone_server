const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

// Base mock fallback if everything fails
const fallbackMock = {
    innings: [
        { team: "Team A", score: "0/0", batters: [], bowlers: [] },
        { team: "Team B", score: "0/0", batters: [], bowlers: [] }
    ]
};

const getMatchScorecard = async (req, res) => {
    const { id } = req.params;

    try {
        // Step 1: Fetch scorepanel to find the Basic Info & League ID
        const scorepanelResponse = await fetch('http://site.api.espn.com/apis/site/v2/sports/cricket/scorepanel');
        if (!scorepanelResponse.ok) throw new Error("Scorepanel unavailable");

        const scorepanelData = await scorepanelResponse.json();

        let foundEvent = null;
        let leagueId = null;

        if (scorepanelData.scores) {
            for (const league of scorepanelData.scores) {
                if (league.events) {
                    const e = league.events.find(ev => ev.id === id);
                    if (e) {
                        foundEvent = e;
                        leagueId = league.leagues && league.leagues[0] ? league.leagues[0].id : null;
                        break;
                    }
                }
            }
        }

        if (!foundEvent) {
            console.log(`Match ${id} not found in scorepanel.`);
            return res.json(fallbackMock);
        }

        // Build Basic Scorecard from Scorepanel Data
        // This ensures at least Team Names and Total Scores are correct even if detailed stats fail.
        const competitor1 = foundEvent.competitions[0].competitors[0];
        const competitor2 = foundEvent.competitions[0].competitors[1];

        const basicScorecard = {
            innings: [
                {
                    team: competitor1.team.displayName,
                    score: competitor1.score || "Yet to bat",
                    batters: [], // Placeholder
                    bowlers: []  // Placeholder
                },
                {
                    team: competitor2.team.displayName,
                    score: competitor2.score || "Yet to bat",
                    batters: [],
                    bowlers: []
                }
            ]
        };

        // Step 2: Try to fetch detailed summary if leagueId exists
        if (leagueId) {
            try {
                const summaryResponse = await fetch(`http://site.api.espn.com/apis/site/v2/sports/cricket/${leagueId}/summary?event=${id}`);

                if (summaryResponse.ok) {
                    const data = await summaryResponse.json();

                    // IF rosters exist, try to map them to batters/bowlers
                    // Note: This mapping is heuristic based on typical ESPN structure

                    if (data.rosters) {
                        // Map roster 0 to inning 0, roster 1 to inning 1 (approximate)
                        // Be careful: Rosters order might match competitors order

                        data.rosters.forEach((rosterTeam, idx) => {
                            // Find corresponding inning in our basicScorecard
                            // We prefer matching by team ID or name if possible, else index
                            let inning = basicScorecard.innings[idx];

                            // Try to match by name
                            const rosterTeamName = rosterTeam.team.displayName;
                            const matchedInning = basicScorecard.innings.find(inn => inn.team === rosterTeamName);
                            if (matchedInning) inning = matchedInning;

                            if (inning && rosterTeam.roster) {
                                // Fill batters (all players usually)
                                inning.batters = rosterTeam.roster.map(p => ({
                                    name: p.athlete.displayName,
                                    status: p.status ? p.status.displayName : "Active", // simplistic
                                    runs: getStat(p, 'runs') || "-",
                                    balls: getStat(p, 'ballsFaced') || "-",
                                    fours: getStat(p, 'fours') || "-",
                                    sixes: getStat(p, 'sixes') || "-",
                                    sr: getStat(p, 'strikeRate') || "-"
                                })).filter(b => b.runs !== "-" || b.status !== "Active"); // simple filter to show only active/batting

                                // Fill bowlers - usually different list or filter?
                                // ESPN rosters are just lists of players. 
                                // We need actual performance lines.
                                // If linescores or stats are missing, we leave empty to avoid "fake" data.
                            }
                        });
                    }
                }
            } catch (err) {
                console.log("Detailed summary fetch failed, using basic info only.", err.message);
            }
        }

        console.log(`Returning dynamic scorecard for ${competitor1.team.name} vs ${competitor2.team.name}`);
        res.json(basicScorecard);

    } catch (error) {
        console.error("Critical error in scorecard:", error);
        res.json(fallbackMock);
    }
};

// Helper to extract stat safely if structure varies
// Helper to extract stat safely if structure varies
function getStat(player, statName) {
    if (player.linescores && player.linescores.length > 0) {
        // Stats are often in a nested 'linescores' array inside the inning object
        // e.g. player.linescores[0].linescores = [{name: 'runs', value: 10}, ...]

        const inningStats = player.linescores[0];

        if (inningStats.linescores && Array.isArray(inningStats.linescores)) {
            const s = inningStats.linescores.find(st => st.name === statName);
            return s ? (s.displayValue || s.value) : null;
        }

        // Fallback: Check if 'stats' array exists instead (sometimes behaves differently)
        if (inningStats.stats && Array.isArray(inningStats.stats)) {
            const s = inningStats.stats.find(st => st.name === statName);
            return s ? (s.displayValue || s.value) : null;
        }
    }
    return null;
}

module.exports = { getMatchScorecard };
