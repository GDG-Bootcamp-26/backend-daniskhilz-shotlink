const { nanoid } = require('nanoid');
const Url = require('../models/url.model');

const generateUniqueShortCode = async (length = 7, maxRetries = 5) => {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const code = nanoid(length);
    const exists = await Url.exists({ shortCode: code });
    if (!exists) {
      return code;
    }
  }

  const error = new Error('Could not generate a unique short code. Please try again.');
  error.statusCode = 500;
  throw error;
};

module.exports = generateUniqueShortCode;