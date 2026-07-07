const mongoose = require("mongoose");

const jobSchema = mongoose.Schema(
  {
    employer: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    title: {
      type: String,
      required: [true, "Please add a title"],
    },
    company: {
      type: String,
      required: [true, "Please add a company name"],
    },
    location: {
      type: String,
      required: [true, "Please add a location"],
    },
    type: {
      type: String,
      required: [true, "Please add a job type"],
      enum: ["Full-time", "Part-time", "Contract", "Internship"],
    },
    description: {
      type: String,
      required: [true, "Please add a description"],
    },
    requirements: {
      type: [String],
      required: [true, "Please add requirements"],
    },
    salary: {
      min: {
        type: Number,
        required: [true, "Please add a minimum salary"],
      },
      max: {
        type: Number,
        required: [true, "Please add a maximum salary"],
      },
      currency: {
        type: String,
        default: "USD",
      },
    },
    experience: {
      type: String,
      required: [true, "Please add experience level"],
      enum: ["Entry", "Junior", "Mid-Level", "Senior", "Lead"],
    },
    skills: {
      type: [String],
      required: [true, "Please add required skills"],
    },
    applications: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Application",
      },
    ],
    status: {
      type: String,
      enum: ["open", "closed", "draft"],
      default: "open",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Job", jobSchema);
