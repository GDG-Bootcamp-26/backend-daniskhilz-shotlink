const express = require("express");
const { protect } = require("../middleware/auth.middleware");
const urlController = require("../controllers/url.controller");
const {
  validateBody,
  createUrlSchema,
  updateUrlSchema,
} = require("../validators/shotlink.validator");
const router = express.Router();

router.use(protect);

router.post("/", validateBody(createUrlSchema), urlController.createShortUrl);
router.get("/", urlController.getAllUrls);
router.get("/:id/analytics", urlController.getAnalytics);
router.get("/:id", urlController.getSingleUrl);
router.put("/:id", validateBody(updateUrlSchema), urlController.updateUrl);
router.patch("/:id", validateBody(updateUrlSchema), urlController.updateUrl);
router.delete("/:id", urlController.deleteUrl);

module.exports = router;
