const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const auth = require("../middleware/auth");

// Get user's applications
router.get("/", auth, async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id })
      .populate("job")
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Create application
router.post("/", auth, async (req, res) => {
  try {
    const { jobId, resume, coverLetter } = req.body;

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user.id,
    });

    if (existingApplication) {
      return res.status(400).json({ message: "Already applied to this job" });
    }

    const application = new Application({
      job: jobId,
      applicant: req.user.id,
      resume,
      coverLetter,
    });

    await application.save();
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get applications for a job
router.get("/job/:jobId", auth, async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId })
      .populate("applicant", "-password")
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update application status
router.put("/:id/status", auth, async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = status;
    await application.save();

    res.json(application);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
