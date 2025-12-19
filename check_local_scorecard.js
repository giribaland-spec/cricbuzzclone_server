const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const matchId = '1493241'; // From previous check
console.log(`Checking scorecard for ${matchId}...`);
fetch(`http://localhost:3000/api/matches/${matchId}/scorecard`)
    .then(r => r.json())
    .then(data => {
        console.log("Scorecard Response Keys:", Object.keys(data));
        // console.log("Data snippet:", JSON.stringify(data).slice(0, 200));
    })
    .catch(console.error);
