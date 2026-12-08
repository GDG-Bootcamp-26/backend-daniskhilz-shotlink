const urlService = require('../services/url.service');

const formatShortUrlResponse = (req, urlDoc) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  return {
    id: urlDoc._id,
    originalUrl: urlDoc.originalUrl,
    shortCode: urlDoc.shortCode,
    shortUrl: `${baseUrl}/${urlDoc.shortCode}`,
    clicks: urlDoc.clicks,
    lastClickedAt: urlDoc.lastClickedAt,
    createdAt: urlDoc.createdAt,
    updatedAt: urlDoc.updatedAt,
  };
};

const createShortUrl = async (req, res, next) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        message: 'originalUrl is required',
      });
    }

    const created = await urlService.createShortUrl({
      userId: req.user._id,
      originalUrl,
    });

    return res.status(201).json({
      success: true,
      message: 'Short URL created successfully',
      data: formatShortUrlResponse(req, created),
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

const getAllUrls = async (req, res, next) => {
  try {
    const urls = await urlService.getUserUrls(req.user._id);
    return res.status(200).json({
      success: true,
      count: urls.length,
      data: urls.map((item) => formatShortUrlResponse(req, item)),
    });
  } catch (error) {
    next(error);
  }
};

const getSingleUrl = async (req, res, next) => {
  try {
    const url = await urlService.getUrlById(req.params.id, req.user._id);
    return res.status(200).json({
      success: true,
      data: formatShortUrlResponse(req, url),
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

const updateUrl = async (req, res, next) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        message: 'originalUrl is required to update',
      });
    }

    const updated = await urlService.updateUrl(req.params.id, req.user._id, { originalUrl });
    return res.status(200).json({
      success: true,
      message: 'URL updated successfully',
      data: formatShortUrlResponse(req, updated),
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

const deleteUrl = async (req, res, next) => {
  try {
    await urlService.deleteUrl(req.params.id, req.user._id);
    return res.status(200).json({
      success: true,
      message: 'URL deleted successfully',
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

const getAnalytics = async (req, res, next) => {
  try {
    const analytics = await urlService.getUrlAnalytics(req.params.id, req.user._id);
    const baseUrl = `${req.protocol}://${req.get('host')}`;

    return res.status(200).json({
      success: true,
      data: {
        ...analytics,
        shortUrl: `${baseUrl}/${analytics.shortCode}`,
      },
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

const redirectUrl = async (req, res, next) => {
  try {
    const url = await urlService.handleRedirectAndTrack(req.params.code);
    return res.redirect(302, url.originalUrl);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

module.exports = {
  createShortUrl,
  getAllUrls,
  getSingleUrl,
  updateUrl,
  deleteUrl,
  getAnalytics,
  redirectUrl,
};