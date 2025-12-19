const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

fetch('http://localhost:3000/api/matches')
    .then(r => r.json())
    .then(matches => {
        matches.forEach(m => {
            console.log(`${m.id}:${m.status}`);
        });
    })
    .catch(console.error);
