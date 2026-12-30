CREATE TABLE IF NOT EXISTS internships (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  company VARCHAR(120) NOT NULL,
  location VARCHAR(120) NOT NULL DEFAULT 'Not specified',
  work_mode VARCHAR(20) NOT NULL DEFAULT 'On-site'
    CHECK (work_mode IN ('On-site', 'Remote', 'Hybrid')),
  internship_type VARCHAR(60) NOT NULL DEFAULT 'Internship',
  stipend VARCHAR(80) NOT NULL DEFAULT 'Not disclosed',
  duration VARCHAR(60) NOT NULL DEFAULT 'Not specified',
  description TEXT NOT NULL DEFAULT '',
  eligibility TEXT NOT NULL DEFAULT '',
  application_url TEXT NOT NULL DEFAULT '',
  deadline DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_internships_created_at ON internships(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_internships_company ON internships(company);
