const asyncHandler = require("express-async-handler");
const Application = require("../models/applicationModel");
const Job = require("../models/jobModel");

// @desc    Create new application
// @route   POST /api/applications
// @access  Private
const createApplication = asyncHandler(async (req, res) => {
  const { jobId, resume, coverLetter } = req.body;

  // Check if job exists
  const job = await Job.findById(jobId);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  // Check if user has already applied
  const existingApplication = await Application.findOne({
    job: jobId,
    applicant: req.user._id,
  });

  if (existingApplication) {
    res.status(400);
    throw new Error("You have already applied for this job");
  }

  const application = await Application.create({
    job: jobId,
    applicant: req.user._id,
    resume,
    coverLetter,
  });

  if (application) {
    // Add application to job's applications array
    job.applications.push(application._id);
    await job.save();

    res.status(201).json(application);
  } else {
    res.status(400);
    throw new Error("Invalid application data");
  }
});

// @desc    Get user applications
// @route   GET /api/applications
// @access  Private
const getUserApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ applicant: req.user._id })
    .populate("job", "title company location type")
    .sort({ createdAt: -1 });

  res.json(applications);
});

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private
const getApplication = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id)
    .populate("job", "title company location type")
    .populate("applicant", "name email");

  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  // Check if user is the applicant or the employer
  const job = await Job.findById(application.job);
  if (
    application.applicant._id.toString() !== req.user.id &&
    job.employer.toString() !== req.user.id
  ) {
    res.status(401);
    throw new Error("Not authorized to view this application");
  }

  res.json(application);
});

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private/Employer
const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const application = await Application.findById(req.params.id);

  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  // Check if user is the employer
  const job = await Job.findById(application.job);
  if (job.employer.toString() !== req.user.id) {
    res.status(401);
    throw new Error("Not authorized to update this application");
  }

  application.status = status;
  const updatedApplication = await application.save();

  res.json(updatedApplication);
});

// @desc    Get job applications
// @route   GET /api/applications/job/:jobId
// @access  Private/Employer
const getJobApplications = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.jobId);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  if (job.employer.toString() !== req.user.id) {
    res.status(401);
    throw new Error("Not authorized to view these applications");
  }

  const applications = await Application.find({ job: req.params.jobId })
    .populate("applicant", "name email")
    .sort({ createdAt: -1 });

  res.json(applications);
});

module.exports = {
  createApplication,
  getUserApplications,
  getApplication,
  updateApplicationStatus,
  getJobApplications,
};
