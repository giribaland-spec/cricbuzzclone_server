const Parser = require('rss-parser');
const { news: mockNews } = require('../db/data');

const parser = new Parser();

const getNews = async (req, res) => {
    try {
        const feed = await parser.parseURL('https://www.espncricinfo.com/rss/content/story/feeds/0.xml');
        const liveNews = feed.items.map((item, index) => ({
            id: `live-${index}`,
            headline: item.title,
            summary: item.contentSnippet || item.content,
            timestamp: new Date(item.pubDate).toLocaleString(), // Format date
            link: item.link
        })).slice(0, 5); // Limit to 5 live stories

        res.json(liveNews);
    } catch (error) {
        console.error("Error fetching live news:", error);
        res.json(mockNews);
    }
};

module.exports = { getNews };
