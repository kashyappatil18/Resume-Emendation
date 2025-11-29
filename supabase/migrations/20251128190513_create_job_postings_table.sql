/*
  # Job Postings Schema

  ## Summary
  Creates tables for job postings managed by recruiters (admin users).

  ## New Tables
  1. `job_postings`
     - `id` (uuid, primary key)
     - `title` (text) - Job title
     - `company` (text) - Company name
     - `description` (text) - Detailed job description
     - `required_skills` (text[]) - Array of required skills
     - `domain` (text) - Job domain/category
     - `location` (text) - Job location
     - `salary_range` (text) - Salary information
     - `posted_by` (uuid) - Admin user who posted the job
     - `created_at` (timestamptz)
     - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on job_postings table
  - All authenticated users can view job postings
  - Only admins can create, update, or delete job postings

  ## Important Notes
  1. Jobs are publicly visible to all authenticated users
  2. Only users with 'admin' role can manage job postings
  3. Required skills stored as array for efficient matching
*/

CREATE TABLE IF NOT EXISTS job_postings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  company text NOT NULL,
  description text NOT NULL,
  required_skills text[] NOT NULL DEFAULT '{}',
  domain text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  salary_range text DEFAULT '',
  posted_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_job_postings_domain ON job_postings(domain);
CREATE INDEX IF NOT EXISTS idx_job_postings_created_at ON job_postings(created_at DESC);

ALTER TABLE job_postings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view job postings"
  ON job_postings
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert job postings"
  ON job_postings
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update own job postings"
  ON job_postings
  FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = posted_by
    AND EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    auth.uid() = posted_by
    AND EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can delete own job postings"
  ON job_postings
  FOR DELETE
  TO authenticated
  USING (
    auth.uid() = posted_by
    AND EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );
