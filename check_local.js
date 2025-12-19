const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

fetch('http://localhost:3000/api/matches')
    .then(r => r.json())
    .then(data => {
        console.log("Matches:", JSON.stringify(data, null, 2));
    })
    .catch(console.error);
