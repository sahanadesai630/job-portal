const xss = require("xss");
const mongoSanitize = require("express-mongo-sanitize");

// Sanitize request body, query, and params
const sanitizeData = (obj) => {
  if (obj !== null && typeof obj === "object") {
    Object.keys(obj).forEach((key) => {
      if (typeof obj[key] === "string") {
        // Sanitize string values
        obj[key] = xss(obj[key]);
      } else if (typeof obj[key] === "object") {
        // Recursively sanitize nested objects
        sanitizeData(obj[key]);
      }
    });
  }
  return obj;
};

const sanitize = (req, res, next) => {
  // Sanitize body
  if (req.body) {
    req.body = sanitizeData(req.body);
  }

  // Sanitize query parameters
  if (req.query) {
    req.query = sanitizeData(req.query);
  }

  // Sanitize URL parameters
  if (req.params) {
    req.params = sanitizeData(req.params);
  }

  // Remove $ and . from request body keys (MongoDB Injection)
  req = mongoSanitize.sanitize(req);

  next();
};

module.exports = sanitize;
