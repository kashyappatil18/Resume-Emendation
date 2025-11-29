/*
  # Job Matching and Analysis Schema

  ## Summary
  Creates tables for AI-powered job matching between resumes and job postings.

  ## New Tables
  1. `job_matches`
     - `id` (uuid, primary key)
     - `resume_id` (uuid, foreign key to resumes)
     - `job_id` (uuid, foreign key to job_postings)
     - `match_score` (integer) - Percentage match score (0-100)
     - `missing_skills` (text[]) - Skills missing from resume
     - `matching_skills` (text[]) - Skills that match
     - `recommendations` (text[]) - AI-generated improvement suggestions
     - `status` (text) - 'pending', 'approved', 'rejected'
     - `created_at` (timestamptz)

  ## Security
  - Enable RLS on job_matches table
  - Users can only view their own matches
  - Users can update status of their own matches

  ## Important Notes
  1. Match scores calculated using AI/ML similarity algorithms
  2. Missing skills trigger learning resource recommendations
  3. Status tracks user feedback for iterative improvement
*/

CREATE TABLE IF NOT EXISTS job_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
  job_id uuid NOT NULL REFERENCES job_postings(id) ON DELETE CASCADE,
  match_score integer NOT NULL DEFAULT 0 CHECK (match_score >= 0 AND match_score <= 100),
  missing_skills text[] NOT NULL DEFAULT '{}',
  matching_skills text[] NOT NULL DEFAULT '{}',
  recommendations text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_job_matches_resume_id ON job_matches(resume_id);
CREATE INDEX IF NOT EXISTS idx_job_matches_job_id ON job_matches(job_id);
CREATE INDEX IF NOT EXISTS idx_job_matches_score ON job_matches(match_score DESC);

ALTER TABLE job_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own job matches"
  ON job_matches
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = job_matches.resume_id
      AND resumes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own job matches"
  ON job_matches
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = job_matches.resume_id
      AND resumes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own job matches"
  ON job_matches
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = job_matches.resume_id
      AND resumes.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = job_matches.resume_id
      AND resumes.user_id = auth.uid()
    )
  );
