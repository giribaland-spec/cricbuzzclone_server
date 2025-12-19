const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

async function parseStats() {
    try {
        const response = await fetch('http://site.api.espn.com/apis/site/v2/sports/cricket/scorepanel');
        const data = await response.json();

        // Find a live or recent event
        let event = null;
        let leagueId = null;

        if (data.scores) {
            for (const league of data.scores) {
                if (league.events && league.events.length > 0) {
                    event = league.events[0];
                    leagueId = league.leagues[0].id;
                    break;
                }
            }
        }

        if (!event) return;

        const sumRes = await fetch(`http://site.api.espn.com/apis/site/v2/sports/cricket/${leagueId}/summary?event=${event.id}`);
        const sumData = await sumRes.json();

        if (sumData.rosters) {
            sumData.rosters.forEach(team => {
                console.log(`\nTeam: ${team.team.displayName}`);
                team.roster.slice(0, 5).forEach(player => {
                    console.log(`  ${player.athlete.displayName}:`);
                    if (player.linescores && player.linescores.length > 0) {
                        const ls = player.linescores[0]; // Assuming current inning
                        // Check if stats are in 'stats' array or direct
                        if (ls.stats && Array.isArray(ls.stats)) {
                            console.log("    Found stats array:");
                            ls.stats.forEach(s => console.log(`      ${s.name}: ${s.value} (Display: ${s.displayValue})`));
                        } else {
                            // Try direct keys
                            console.log("    Direct keys check:");
                            ['runs', 'ballsFaced', 'fours', 'sixes', 'strikeRate', 'wickets', 'conceded'].forEach(k => {
                                if (ls[k] !== undefined) console.log(`      ${k}: ${ls[k]}`);
                            });
                        }
                    } else {
                        console.log("    No linescores");
                    }
                });
            });
        }

    } catch (e) {
        console.error(e);
    }
}

parseStats();
