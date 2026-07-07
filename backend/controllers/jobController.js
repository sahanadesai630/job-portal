const asyncHandler = require("express-async-handler");
const Job = require("../models/jobModel");

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
const getJobs = asyncHandler(async (req, res) => {
  const pageSize = 10;
  const page = Number(req.query.page) || 1;

  const keyword = req.query.keyword
    ? {
        $or: [
          { title: { $regex: req.query.keyword, $options: "i" } },
          { description: { $regex: req.query.keyword, $options: "i" } },
          { company: { $regex: req.query.keyword, $options: "i" } },
        ],
      }
    : {};

  const count = await Job.countDocuments({ ...keyword });
  const jobs = await Job.find({ ...keyword })
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort({ createdAt: -1 });

  res.json({
    jobs,
    page,
    pages: Math.ceil(count / pageSize),
  });
});

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
const getJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate(
    "employer",
    "name company"
  );

  if (job) {
    res.json(job);
  } else {
    res.status(404);
    throw new Error("Job not found");
  }
});

// @desc    Create a job
// @route   POST /api/jobs
// @access  Private/Employer
const createJob = asyncHandler(async (req, res) => {
  const {
    title,
    company,
    location,
    type,
    description,
    requirements,
    salary,
    experience,
    skills,
  } = req.body;

  const job = await Job.create({
    employer: req.user._id,
    title,
    company,
    location,
    type,
    description,
    requirements,
    salary,
    experience,
    skills,
  });

  if (job) {
    res.status(201).json(job);
  } else {
    res.status(400);
    throw new Error("Invalid job data");
  }
});

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private/Employer
const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  // Check if user is job owner
  if (job.employer.toString() !== req.user.id) {
    res.status(401);
    throw new Error("Not authorized to update this job");
  }

  const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.json(updatedJob);
});

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Private/Employer
const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  // Check if user is job owner
  if (job.employer.toString() !== req.user.id) {
    res.status(401);
    throw new Error("Not authorized to delete this job");
  }

  await job.remove();
  res.json({ message: "Job removed" });
});

// @desc    Get employer jobs
// @route   GET /api/jobs/employer
// @access  Private/Employer
const getEmployerJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ employer: req.user._id }).sort({
    createdAt: -1,
  });
  res.json(jobs);
});

module.exports = {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getEmployerJobs,
};
