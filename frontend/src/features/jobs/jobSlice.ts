import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  description: string;
  requirements: string[];
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  experience: 'Entry' | 'Junior' | 'Mid-Level' | 'Senior' | 'Lead';
  skills: string[];
  status: 'open' | 'closed' | 'draft';
  createdAt: string;
}

interface JobsState {
  jobs: Job[];
  job: Job | null;
  isLoading: boolean;
  error: string | null;
  totalPages: number;
  currentPage: number;
}

const initialState: JobsState = {
  jobs: [],
  job: null,
  isLoading: false,
  error: null,
  totalPages: 1,
  currentPage: 1,
};

export const fetchJobs = createAsyncThunk(
  'jobs/fetchJobs',
  async ({ page = 1, keyword = '' }: { page?: number; keyword?: string }) => {
    const response = await api.get(`/jobs?page=${page}&keyword=${keyword}`);
    return response.data;
  }
);

export const fetchJob = createAsyncThunk(
  'jobs/fetchJob',
  async (id: string) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  }
);

export const createJob = createAsyncThunk(
  'jobs/createJob',
  async (jobData: Omit<Job, '_id' | 'createdAt'>) => {
    const response = await api.post('/jobs', jobData);
    return response.data;
  }
);

export const updateJob = createAsyncThunk(
  'jobs/updateJob',
  async ({ id, jobData }: { id: string; jobData: Partial<Job> }) => {
    const response = await api.put(`/jobs/${id}`, jobData);
    return response.data;
  }
);

export const deleteJob = createAsyncThunk(
  'jobs/deleteJob',
  async (id: string) => {
    await api.delete(`/jobs/${id}`);
    return id;
  }
);

const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    clearJobError: (state) => {
      state.error = null;
    },
    clearJob: (state) => {
      state.job = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Jobs
      .addCase(fetchJobs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = action.payload.jobs;
        state.totalPages = action.payload.pages;
        state.currentPage = action.payload.page;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch jobs';
      })
      // Fetch Single Job
      .addCase(fetchJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.job = action.payload;
      })
      .addCase(fetchJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch job';
      })
      // Create Job
      .addCase(createJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs.unshift(action.payload);
      })
      .addCase(createJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to create job';
      })
      // Update Job
      .addCase(updateJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = state.jobs.map(job =>
          job._id === action.payload._id ? action.payload : job
        );
        state.job = action.payload;
      })
      .addCase(updateJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to update job';
      })
      // Delete Job
      .addCase(deleteJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = state.jobs.filter(job => job._id !== action.payload);
      })
      .addCase(deleteJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to delete job';
      });
  },
});

export const { clearJobError, clearJob } = jobSlice.actions;
export default jobSlice.reducer; 