const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please provide a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const loginSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address"),
  password: z.string().min(1, "Password is required"),
});

const createUrlSchema = z.object({
  originalUrl: z
    .string()
    .trim()
    .url("Please provide a valid URL starting with http:// or https://"),
});

const updateUrlSchema = z.object({
  originalUrl: z
    .string()
    .trim()
    .url("Please provide a valid URL starting with http:// or https://"),
});

const validateBody = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: parsed.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  req.body = parsed.data;
  next();
};

module.exports = {
  registerSchema,
  loginSchema,
  createUrlSchema,
  updateUrlSchema,
  validateBody,
};
