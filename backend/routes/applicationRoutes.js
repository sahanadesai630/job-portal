const express = require("express");
const router = express.Router();
const {
  createApplication,
  getApplications,
  getApplication,
  updateApplicationStatus,
  getJobApplications,
  getUserApplications,
} = require("../controllers/applicationController");
const { protect, isEmployer } = require("../middleware/authMiddleware");

router
  .route("/")
  .post(protect, createApplication)
  .get(protect, getUserApplications);

router.get("/job/:jobId", protect, isEmployer, getJobApplications);
router.get("/:id", protect, getApplication);
router.put("/:id/status", protect, isEmployer, updateApplicationStatus);

module.exports = router;
