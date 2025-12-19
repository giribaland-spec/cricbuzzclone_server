const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));
const fs = require('fs');

async function fetchAndSaveSummary() {
    try {
        console.log("Fetching scorepanel to get a live/recent match ID...");
        const response = await fetch('http://site.api.espn.com/apis/site/v2/sports/cricket/scorepanel');
        const data = await response.json();

        let validId = null;
        let leagueId = null;

        if (data.scores) {
            for (const league of data.scores) {
                if (league.events && league.events.length > 0) {
                    validId = league.events[0].id;
                    leagueId = league.leagues[0].id;
                    console.log(`Found ID: ${validId} in League: ${leagueId}`);
                    break;
                }
            }
        }

        if (!validId) {
            console.log("No live match found. Cannot capture structure.");
            return;
        }

        console.log(`Fetching summary for ${validId}...`);
        const summaryRes = await fetch(`http://site.api.espn.com/apis/site/v2/sports/cricket/${leagueId}/summary?event=${validId}`);

        if (summaryRes.ok) {
            const summaryData = await summaryRes.json();
            fs.writeFileSync('server/espn_summary_sample.json', JSON.stringify(summaryData, null, 2));
            console.log("Saved summary to server/espn_summary_sample.json");
        } else {
            console.log("Failed to fetch summary:", summaryRes.status);
        }

    } catch (e) {
        console.error(e);
    }
}

fetchAndSaveSummary();
