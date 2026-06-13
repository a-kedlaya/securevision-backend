const { scanURL } = require('../services/scanService');
const Scan = require('../models/Scan');

/**
 * POST /api/scan
 * body: { url: "https://..." }
 */
const scanController = async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ message: 'URL is required' });
    }

    // run scanner service
    const result = await scanURL(url);

    // store in DB
    try {
      await Scan.create({
        url: result.url,
        score: result.score,
        riskLevel: result.riskLevel,
        reasons: result.reasons,
        warning: result.warning,
        meta: result.meta
      });
    } catch (dbErr) {
      console.warn('Failed to save scan history:', dbErr.message || dbErr);
    }

    return res.json(result);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/scan/history
 */
const historyController = async (req, res, next) => {
  try {
    const items = await Scan.find().sort({ createdAt: -1 }).limit(100).lean();
    res.json({ count: items.length, items });
  } catch (err) {
    next(err);
  }
};

module.exports = { scanController, historyController };
