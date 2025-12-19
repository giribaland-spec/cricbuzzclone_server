const express = require('express');
const { getMatches } = require('../controllers/matchController');
const { getNews } = require('../controllers/newsController');

const { getMatchScorecard } = require('../controllers/scorecardController');

const router = express.Router();

router.get('/matches', getMatches);
router.get('/matches/:id/scorecard', getMatchScorecard);
router.get('/news', getNews);

module.exports = router;
