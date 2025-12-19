const { matches: mockMatches } = require('../db/data');
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const getMatches = async (req, res) => {
    try {
        const response = await fetch('http://site.api.espn.com/apis/site/v2/sports/cricket/scorepanel');
        const data = await response.json();

        // Extract relevant match data
        const liveMatches = [];

        if (data.scores) {
            data.scores.forEach(league => {
                league.events.forEach(event => {
                    const competition = event.competitions[0];
                    const match = {
                        id: event.id,
                        series: league.leagues[0].name,
                        team1: competition.competitors[0].team.displayName,
                        team2: competition.competitors[1].team.displayName,
                        status: event.status.type.detail,
                        live: event.status.type.state === 'in',
                        score1: competition.competitors[0].score || 'Yet to bat',
                        score2: competition.competitors[1].score || 'Yet to bat'
                    };
                    liveMatches.push(match);
                });
            });
        }

        if (liveMatches.length > 0) {
            res.json(liveMatches);
        } else {
            res.json(mockMatches);
        }

    } catch (error) {
        console.error("Error fetching live matches:", error);
        res.json(mockMatches);
    }
};

module.exports = { getMatches };
