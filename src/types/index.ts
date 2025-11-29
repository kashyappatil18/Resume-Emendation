export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
  created_at: string;
}

export interface Resume {
  id: string;
  user_id: string;
  file_name: string;
  file_url: string;
  parsed_data: ResumeData;
  created_at: string;
  updated_at: string;
}

export interface ResumeData {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  education: Education[];
  experience: Experience[];
  summary: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  description: string;
  required_skills: string[];
  domain: string;
  location: string;
  salary_range: string;
  posted_by: string;
  created_at: string;
}

export interface JobMatch {
  id: string;
  resume_id: string;
  job_id: string;
  match_score: number;
  missing_skills: string[];
  matching_skills: string[];
  recommendations: string[];
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface OptimizedResume {
  id: string;
  original_resume_id: string;
  job_id: string;
  optimized_content: ResumeData;
  ats_score: number;
  improvements: string[];
  created_at: string;
}

export interface SkillRecommendation {
  skill: string;
  priority: 'high' | 'medium' | 'low';
  resources: LearningResource[];
}

export interface LearningResource {
  title: string;
  url: string;
  type: 'course' | 'tutorial' | 'documentation';
  platform: string;
}
