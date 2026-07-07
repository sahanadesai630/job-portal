# Job Portal - MERN Stack Application

A modern job portal application built using the MERN (MongoDB, Express.js, React.js, Node.js) stack. This platform connects job seekers with employers, providing a seamless experience for job posting, job searching, and application management.

## Features

- **User Authentication**

  - Separate authentication for job seekers and employers
  - JWT-based authentication
  - Password encryption

- **For Job Seekers**

  - Create and manage professional profile
  - Search and filter jobs
  - Apply to jobs with resume/CV
  - Track application status
  - Save favorite jobs

- **For Employers**
  - Company profile management
  - Post and manage job listings
  - Review applications
  - Manage candidates
  - Dashboard with analytics

## Tech Stack

- **Frontend**: React.js, Redux Toolkit, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **File Upload**: Multer
- **API Testing**: Postman

## Getting Started

### Prerequisites

- Node.js (v14+ recommended)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/job-portal.git
cd job-portal
```

2. Install dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
npm run install-client
```

3. Create a .env file in the root directory and add:

```
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

4. Run the application

```bash
# Run both frontend and backend
npm run dev

# Run backend only
npm run server

# Run frontend only
npm run client
```

## API Endpoints

### Auth Routes

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile

### Job Routes

- GET /api/jobs
- POST /api/jobs
- GET /api/jobs/:id
- PUT /api/jobs/:id
- DELETE /api/jobs/:id

### Application Routes

- POST /api/applications
- GET /api/applications
- GET /api/applications/:id
- PUT /api/applications/:id

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
