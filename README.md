# AI Resume Emendation and Job Analysis System

An intelligent, AI-powered platform that helps job seekers optimize their resumes and match with relevant job opportunities. Built with React, TypeScript, Tailwind CSS, and Supabase.

## Overview

This system addresses the challenge of resume optimization in today's competitive job market by combining AI-driven resume parsing, job retrieval, and resume emendation with iterative feedback, ensuring that resumes are job-specific, ATS-friendly, and continuously improving.

## Key Features

### For Job Seekers (Users)

1. **Resume Upload & Parsing**
   - Upload resumes in PDF or DOCX format
   - AI-powered parsing using NLP techniques
   - Extract structured data: skills, education, experience
   - Store parsed data securely in database

2. **Job Matching & Analysis**
   - View personalized job recommendations
   - AI-driven match scoring (0-100%)
   - Identify matching skills vs missing skills
   - Get targeted improvement recommendations
   - Real-time job analysis with AI

3. **AI Resume Optimizer**
   - Enhance resume content with AI
   - Improve ATS compatibility (score 0-100%)
   - Add impactful action verbs
   - Quantify achievements with metrics
   - Job-specific resume optimization
   - Download optimized resume as PDF

4. **Skill Development**
   - Personalized skill gap analysis
   - Priority-based skill recommendations
   - Curated learning resources
   - Multiple resource types (courses, tutorials, documentation)
   - Platform links (Udemy, Coursera, YouTube, etc.)

5. **Iterative Feedback Loop**
   - Approve or reject optimized resumes
   - Provide feedback for refinement
   - Continuous improvement based on user input

### For Recruiters (Admins)

1. **Job Management Dashboard**
   - Post new job openings
   - Manage job descriptions
   - Define required skills and qualifications
   - Set salary ranges and locations
   - Edit and delete job postings

## Technology Stack

### Frontend
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

### Backend & Database
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Authentication
  - Row Level Security (RLS)
  - Real-time subscriptions

### AI/ML (Simulated in MVP)
- Resume parsing (BERT, LayoutLM)
- Job matching algorithms
- Content optimization (GPT/T5/BART)
- Skill extraction and analysis

## Database Schema

### Tables

1. **profiles** - User profiles with role-based access
2. **resumes** - Uploaded resumes with parsed data
3. **job_postings** - Job listings from recruiters
4. **job_matches** - AI-generated resume-job matches
5. **optimized_resumes** - AI-enhanced resume versions

All tables protected with Row Level Security (RLS) for data privacy.

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Usage

### Creating an Account

1. Visit the application
2. Click "Sign Up"
3. Choose account type:
   - **Job Seeker** - For candidates looking for jobs
   - **Recruiter** - For posting and managing jobs
4. Enter email and password
5. Sign in to access the dashboard

### Job Seeker Workflow

1. **Upload Resume**
   - Navigate to "Upload Resume" tab
   - Drag and drop your resume (PDF/DOCX)
   - Wait for AI parsing to complete

2. **View Job Matches**
   - Switch to "Job Matching" tab
   - Browse recommended jobs
   - Click on jobs to analyze match score
   - View matching/missing skills
   - Get improvement recommendations

3. **Optimize Resume**
   - Go to "AI Optimizer" tab
   - Click "Start Optimization"
   - Review AI improvements
   - Check ATS score
   - Approve or request refinement
   - Download optimized PDF

4. **Skill Development**
   - View skill gap analysis
   - Access learning resources
   - Follow recommended courses

### Recruiter Workflow

1. **Post Jobs**
   - Click "Post New Job"
   - Fill in job details
   - Add required skills
   - Set location and salary
   - Submit job posting

2. **Manage Jobs**
   - View all posted jobs
   - Edit job details
   - Delete old postings

## Design Philosophy

### Modern & Professional
- Clean slate/blue color scheme
- Gradient accents for visual interest
- Glassmorphism effects with backdrop blur
- Smooth transitions and animations
- Responsive design for all devices

### User Experience
- Intuitive navigation with clear tabs
- Real-time feedback and loading states
- Interactive elements with hover effects
- Clear visual hierarchy
- Accessible color contrasts

### Security & Privacy
- Row Level Security on all tables
- Authentication required for all features
- Users can only access their own data
- Secure password handling
- Protected API endpoints

## Features in Detail

### Resume Parsing
The system uses AI/NLP to extract:
- Personal information (name, email, phone)
- Professional summary
- Work experience with descriptions
- Educational background
- Technical and soft skills
- Achievements and metrics

### Job Matching Algorithm
Matches are calculated based on:
- Skill overlap percentage
- Experience level alignment
- Education requirements
- Domain relevance
- Location preferences

### Resume Optimization
AI enhancements include:
- Action verb improvements
- Keyword optimization for ATS
- Quantifiable achievements
- Formatting for readability
- Industry-specific terminology
- Tailored content for job description

### ATS Compatibility
Optimization focuses on:
- Clean formatting
- Proper section headers
- Keyword density
- Standard fonts and layouts
- No images or graphics
- Machine-readable content

## System Architecture

```
┌─────────────┐
│   Client    │ (React/TypeScript)
└──────┬──────┘
       │
       │ HTTP/WebSocket
       │
┌──────▼──────────┐
│   Supabase      │
│  - Auth         │
│  - Database     │
│  - Storage      │
│  - RLS          │
└─────────────────┘
```

## Security Best Practices

1. **Authentication** - Supabase Auth with email/password
2. **Authorization** - Role-based access control (user/admin)
3. **Data Protection** - Row Level Security on all tables
4. **Input Validation** - TypeScript types and SQL constraints
5. **Secure Storage** - Encrypted data at rest
6. **API Security** - Protected endpoints with JWT tokens

## Future Enhancements

1. Integration with real AI/ML models (BERT, GPT, etc.)
2. LinkedIn profile import
3. Multiple resume versions per job
4. Cover letter generation
5. Interview preparation tips
6. Application tracking
7. Email notifications
8. Analytics dashboard
9. Mobile app (React Native)
10. Resume templates library

## Research Foundation

This system is based on research in:
- Resume parsing with NLP (LayoutLM, BERT)
- Job recommendation systems
- Resume-job matching algorithms
- ATS optimization techniques
- Natural language generation for content improvement

## Contributing

This project was developed as an academic project for:
- Pillai HOC College of Engineering & Technology, Rasayani
- Department of Information Technology
- University of Mumbai, AY 2025-26

## License

Academic Project - All rights reserved

## Team

- Kashyap Patil
- Kashav Sharma
- Priyanshu Patil
- Vedant Sarvankar

**Under the guidance of:** Prof. Ponam Pathak

## Support

For issues or questions, please contact the development team.

---

Built with React, TypeScript, Tailwind CSS, and Supabase
