const Url = require('../models/url.model');
const generateUniqueShortCode = require('../utils/generateCode');

const createShortUrl = async ({ userId, originalUrl }) => {
  const shortCode = await generateUniqueShortCode();

  const url = await Url.create({
    originalUrl: originalUrl.trim(),
    shortCode,
    user: userId,
  });

  return url;
};

const getUserUrls = async (userId) => {
  return Url.find({ user: userId }).sort({ createdAt: -1 });
};

const getOwnedUrlOrThrow = async (urlId, userId) => {
  const url = await Url.findById(urlId);

  if (!url) {
    const error = new Error('Shortened URL not found');
    error.statusCode = 404;
    throw error;
  }

  if (url.user.toString() !== userId.toString()) {
    const error = new Error('Not authorized to access or modify this URL');
    error.statusCode = 403;
    throw error;
  }

  return url;
};

const getUrlById = async (urlId, userId) => {
  return getOwnedUrlOrThrow(urlId, userId);
};

const updateUrl = async (urlId, userId, updates) => {
  const url = await getOwnedUrlOrThrow(urlId, userId);

  if (updates.originalUrl !== undefined) {
    url.originalUrl = updates.originalUrl.trim();
  }

  await url.save();
  return url;
};

const deleteUrl = async (urlId, userId) => {
  const url = await getOwnedUrlOrThrow(urlId, userId);
  await url.deleteOne();
  return url;
};

const handleRedirectAndTrack = async (shortCode) => {
  const url = await Url.findOneAndUpdate(
    { shortCode },
    {
      $inc: { clicks: 1 },
      $set: { lastClickedAt: new Date() },
    },
    { new: true }
  );

  if (!url) {
    const error = new Error('Short link not found');
    error.statusCode = 404;
    throw error;
  }

  return url;
};

const getUrlAnalytics = async (urlId, userId) => {
  const url = await getOwnedUrlOrThrow(urlId, userId);

  return {
    id: url._id,
    shortCode: url.shortCode,
    originalUrl: url.originalUrl,
    totalClicks: url.clicks,
    lastClickedAt: url.lastClickedAt,
    createdAt: url.createdAt,
    updatedAt: url.updatedAt,
  };
};

module.exports = {
  createShortUrl,
  getUserUrls,
  getUrlById,
  updateUrl,
  deleteUrl,
  handleRedirectAndTrack,
  getUrlAnalytics,
};