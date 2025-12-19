const matches = [
  {
    id: 1,
    team1: "Australia",
    team2: "England",
    score1: "245/3 (78 ov)",
    score2: "Yet to bat",
    status: "Day 1 - Stumps",
    live: true,
    series: "The Ashes 2025-26"
  },
  {
    id: 2,
    team1: "India",
    team2: "South Africa",
    score1: "185/6 (20)",
    score2: "117/10 (17.2)",
    status: "India won by 68 runs",
    live: false,
    series: "India tour of South Africa 2025"
  },
  {
    id: 3,
    team1: "West Indies",
    team2: "New Zealand",
    score1: "312/10 (95.2)",
    score2: "145/2 (42)",
    status: "Day 2 - Tea Break",
    live: true,
    series: "West Indies tour of New Zealand"
  },
  {
    id: 4,
    team1: "Ireland Women",
    team2: "South Africa Women",
    score2: "220/5 (50)",
    score1: "180/10 (46.3)",
    status: "SA Women won by 40 runs",
    live: false,
    series: "Ireland Women tour of South Africa"
  }
];

const news = [
  {
    id: 1,
    headline: "IPL 2026 Mini-Auction Kicks Off Today",
    summary: "Excitement builds as teams gear up for the mini-auction with a new INR 18 crore cap on overseas player salaries.",
    timestamp: "1 hour ago"
  },
  {
    id: 2,
    headline: "Ashes 3rd Test: Australia Dominates Day 1",
    summary: "Solid batting performance puts Australia in command at Adelaide against a struggling English attack.",
    timestamp: "3 hours ago"
  },
  {
    id: 3,
    headline: "India takes 2-1 lead in T20I series",
    summary: "Abhishek Sharma's heroics and disciplined bowling help India secure a comfortable win in Dharamshala.",
    timestamp: "12 hours ago"
  },
  {
    id: 4,
    headline: "Gill's form under scrutiny ahead of World Cup",
    summary: "Questions raised over Shubman Gill's spot in the T20 World Cup 2026 squad after recent string of low scores.",
    timestamp: "1 day ago"
  }
];

module.exports = { matches, news };
