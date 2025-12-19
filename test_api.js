const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

async function checkApi() {
    try {
        console.log("Step 1: Fetching matches...");
        const response = await fetch('http://site.api.espn.com/apis/site/v2/sports/cricket/scorepanel');
        if (!response.ok) throw new Error(`Matches request failed: ${response.status}`);
        const data = await response.json();

        let matchId = null;
        if (data.scores && data.scores.length > 0) {
            const firstLeague = data.scores[0];
            if (firstLeague.events && firstLeague.events.length > 0) {
                matchId = firstLeague.events[0].id;
                console.log("Found Match ID:", matchId);
            }
        }

        if (!matchId) {
            console.log("No live match found to test with.");
            return;
        }

        console.log(`Step 2: Fetching summary for match ${matchId}...`);
        const summaryResponse = await fetch(`http://site.api.espn.com/apis/site/v2/sports/cricket/summary?event=${matchId}`);
        if (!summaryResponse.ok) throw new Error(`Summary request failed: ${summaryResponse.status}`);
        const summaryData = await summaryResponse.json();

        console.log("Summary Data Keys:", Object.keys(summaryData));
        if (summaryData.rosters) console.log("Has Rosters");
        if (summaryData.boxscore) console.log("Has Boxscore");

        // Print usage details safely
        // console.log("Sample Boxscore:", JSON.stringify(summaryData.boxscore).slice(0, 200));

    } catch (error) {
        console.error("Error in checkApi:", error.message);
        console.error(error);
    }
}

checkApi();
