/*
  # Optimized Resume Storage Schema

  ## Summary
  Creates tables for storing AI-optimized resume versions with ATS scoring.

  ## New Tables
  1. `optimized_resumes`
     - `id` (uuid, primary key)
     - `original_resume_id` (uuid, foreign key to resumes)
     - `job_id` (uuid, foreign key to job_postings)
     - `optimized_content` (jsonb) - AI-enhanced resume data
     - `ats_score` (integer) - ATS compatibility score (0-100)
     - `improvements` (text[]) - List of improvements made
     - `created_at` (timestamptz)

  ## Security
  - Enable RLS on optimized_resumes table
  - Users can only access their own optimized resumes
  - Prevents unauthorized access to enhanced content

  ## Important Notes
  1. Each optimized resume is job-specific
  2. ATS score measures Applicant Tracking System compatibility
  3. Improvements array details AI enhancements made
  4. Optimized content uses same structure as parsed_data
*/

CREATE TABLE IF NOT EXISTS optimized_resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  original_resume_id uuid NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
  job_id uuid REFERENCES job_postings(id) ON DELETE SET NULL,
  optimized_content jsonb NOT NULL DEFAULT '{}'::jsonb,
  ats_score integer NOT NULL DEFAULT 0 CHECK (ats_score >= 0 AND ats_score <= 100),
  improvements text[] NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_optimized_resumes_original ON optimized_resumes(original_resume_id);
CREATE INDEX IF NOT EXISTS idx_optimized_resumes_job ON optimized_resumes(job_id);

ALTER TABLE optimized_resumes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own optimized resumes"
  ON optimized_resumes
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = optimized_resumes.original_resume_id
      AND resumes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own optimized resumes"
  ON optimized_resumes
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = optimized_resumes.original_resume_id
      AND resumes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own optimized resumes"
  ON optimized_resumes
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = optimized_resumes.original_resume_id
      AND resumes.user_id = auth.uid()
    )
  );
