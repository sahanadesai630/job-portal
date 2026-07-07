import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

interface Application {
  _id: string;
  job: {
    _id: string;
    title: string;
    company: string;
    location: string;
    type: string;
  };
  applicant: {
    _id: string;
    name: string;
    email: string;
  };
  resume: string;
  coverLetter?: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'accepted';
  createdAt: string;
}

interface ApplicationState {
  applications: Application[];
  application: Application | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ApplicationState = {
  applications: [],
  application: null,
  isLoading: false,
  error: null,
};

export const createApplication = createAsyncThunk(
  'applications/createApplication',
  async (applicationData: { jobId: string; resume: string; coverLetter?: string }) => {
    const response = await api.post('/applications', applicationData);
    return response.data;
  }
);

export const fetchUserApplications = createAsyncThunk(
  'applications/fetchUserApplications',
  async () => {
    const response = await api.get('/applications');
    return response.data;
  }
);

export const fetchJobApplications = createAsyncThunk(
  'applications/fetchJobApplications',
  async (jobId: string) => {
    const response = await api.get(`/applications/job/${jobId}`);
    return response.data;
  }
);

export const updateApplicationStatus = createAsyncThunk(
  'applications/updateStatus',
  async ({ id, status }: { id: string; status: Application['status'] }) => {
    const response = await api.put(`/applications/${id}/status`, { status });
    return response.data;
  }
);

const applicationSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    clearApplicationError: (state) => {
      state.error = null;
    },
    clearApplication: (state) => {
      state.application = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Application
      .addCase(createApplication.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createApplication.fulfilled, (state, action) => {
        state.isLoading = false;
        state.applications.unshift(action.payload);
        state.application = action.payload;
      })
      .addCase(createApplication.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to create application';
      })
      // Fetch User Applications
      .addCase(fetchUserApplications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserApplications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.applications = action.payload;
      })
      .addCase(fetchUserApplications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch applications';
      })
      // Fetch Job Applications
      .addCase(fetchJobApplications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchJobApplications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.applications = action.payload;
      })
      .addCase(fetchJobApplications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch job applications';
      })
      // Update Application Status
      .addCase(updateApplicationStatus.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateApplicationStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.applications = state.applications.map(app =>
          app._id === action.payload._id ? action.payload : app
        );
        if (state.application?._id === action.payload._id) {
          state.application = action.payload;
        }
      })
      .addCase(updateApplicationStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to update application status';
      });
  },
});

export const { clearApplicationError, clearApplication } = applicationSlice.actions;
export default applicationSlice.reducer; 