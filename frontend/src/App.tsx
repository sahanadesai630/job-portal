import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import Button from './components/common/Button';
import Input from './components/common/Input';
import Select from './components/common/Select';

// Mock Data for Jobs
const MOCK_JOBS = [
  { id: 1, title: 'Software Engineer', company: 'TechCorp', location: 'Remote', type: 'Full-time' },
  { id: 2, title: 'Frontend Developer', company: 'DesignStudio', location: 'New York, NY', type: 'Contract' },
  { id: 3, title: 'Backend Developer', company: 'DataSystems', location: 'San Francisco, CA', type: 'Full-time' },
];

function App() {
  const [search, setSearch] = useState('');

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-6">
        {/* Header Hero Section */}
        <div className="text-center my-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Find Your Dream Job
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Discover thousands of job opportunities all around the world.
          </p>
        </div>

        {/* Search Bar Block */}
        <div className="bg-white p-4 shadow-md rounded-lg flex flex-col md:flex-row gap-4 items-center mb-8">
          <div className="w-full md:flex-1">
            <Input 
              placeholder="Search job titles or companies..." 
              value={search}
              onChange={(e: any) => setSearch(e.target.value)}
            />
          </div>
          <div className="w-full md:w-48">
            <Select 
              options={[
                { value: 'all', label: 'All Locations' },
                { value: 'remote', label: 'Remote' }
              ]} 
            />
          </div>
          <Button variant="primary" className="w-full md:w-auto px-6 py-2">
            Search
          </Button>
        </div>

        {/* Job Listings */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Latest Job Openings</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_JOBS.map((job) => (
            <div key={job.id} className="bg-white p-6 rounded-lg shadow border border-gray-100 hover:shadow-lg transition">
              <span className="inline-block px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded mb-2">
                {job.type}
              </span>
              <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
              <p className="text-sm text-gray-600 mb-1">{job.company}</p>
              <p className="text-sm text-gray-400 mb-4">{job.location}</p>
              <Button variant="secondary" className="w-full text-center py-2 text-sm">
                Apply Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default App;