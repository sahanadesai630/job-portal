const express = require("express");
const router = express.Router();
const {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getEmployerJobs,
} = require("../controllers/jobController");
const { protect, isEmployer } = require("../middleware/authMiddleware");

router.route("/").get(getJobs).post(protect, isEmployer, createJob);

router.get("/employer", protect, isEmployer, getEmployerJobs);

router
  .route("/:id")
  .get(getJob)
  .put(protect, isEmployer, updateJob)
  .delete(protect, isEmployer, deleteJob);

module.exports = router;
