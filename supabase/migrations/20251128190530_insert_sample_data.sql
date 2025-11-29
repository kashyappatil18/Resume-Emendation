/*
  # Sample Data for Testing

  ## Summary
  Inserts sample job postings to demonstrate the system functionality.

  ## Sample Data
  - 6 job postings across different domains
  - Variety of skill requirements
  - Different experience levels and locations

  ## Important Notes
  1. This is test data for demonstration purposes
  2. Real production data will be added by admin users
  3. Sample jobs cover common tech roles
*/

INSERT INTO job_postings (title, company, description, required_skills, domain, location, salary_range)
VALUES
  (
    'Senior Full Stack Developer',
    'TechCorp Solutions',
    'We are looking for an experienced Full Stack Developer to join our dynamic team. You will work on cutting-edge web applications using modern technologies.',
    ARRAY['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    'Web Development',
    'San Francisco, CA (Remote)',
    '$120k - $160k'
  ),
  (
    'Machine Learning Engineer',
    'AI Innovations Inc',
    'Join our ML team to build intelligent systems. You will develop and deploy machine learning models at scale.',
    ARRAY['Python', 'TensorFlow', 'PyTorch', 'Kubernetes', 'SQL', 'scikit-learn'],
    'Artificial Intelligence',
    'New York, NY (Hybrid)',
    '$140k - $180k'
  ),
  (
    'Frontend Developer',
    'DesignFirst Studios',
    'Create beautiful, responsive user interfaces. Work with designers to bring mockups to life.',
    ARRAY['React', 'TypeScript', 'CSS', 'Tailwind', 'Figma', 'JavaScript'],
    'Web Development',
    'Austin, TX (Remote)',
    '$90k - $130k'
  ),
  (
    'DevOps Engineer',
    'CloudScale Systems',
    'Manage and optimize our cloud infrastructure. Implement CI/CD pipelines and ensure system reliability.',
    ARRAY['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'Python'],
    'DevOps',
    'Seattle, WA (On-site)',
    '$110k - $150k'
  ),
  (
    'Data Scientist',
    'Analytics Pro',
    'Analyze large datasets to extract insights. Build predictive models and create data visualizations.',
    ARRAY['Python', 'R', 'SQL', 'Tableau', 'Machine Learning', 'Statistics'],
    'Data Science',
    'Boston, MA (Hybrid)',
    '$100k - $140k'
  ),
  (
    'Backend Developer',
    'Enterprise Solutions Ltd',
    'Design and implement scalable backend systems. Work with microservices architecture.',
    ARRAY['Node.js', 'Java', 'MongoDB', 'Redis', 'RabbitMQ', 'GraphQL'],
    'Backend Development',
    'Chicago, IL (Remote)',
    '$95k - $135k'
  )
ON CONFLICT DO NOTHING;
