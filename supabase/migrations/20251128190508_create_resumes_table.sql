/*
  # Resume Storage and Parsing Schema

  ## Summary
  Creates tables for storing uploaded resumes and their parsed data using AI/NLP techniques.

  ## New Tables
  1. `resumes`
     - `id` (uuid, primary key)
     - `user_id` (uuid, foreign key to profiles)
     - `file_name` (text)
     - `file_url` (text)
     - `parsed_data` (jsonb) - Structured resume data extracted by AI parser
     - `created_at` (timestamptz)
     - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on resumes table
  - Users can only access their own resumes
  - Admins cannot access user resumes (privacy protection)

  ## Parsed Data Structure
  The parsed_data jsonb column contains:
  - name, email, phone
  - skills array
  - education array (degree, institution, year)
  - experience array (title, company, duration, description)
  - summary text
*/

CREATE TABLE IF NOT EXISTS resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  file_url text DEFAULT '',
  parsed_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_resumes_user_id ON resumes(user_id);

ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own resumes"
  ON resumes
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own resumes"
  ON resumes
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own resumes"
  ON resumes
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own resumes"
  ON resumes
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
