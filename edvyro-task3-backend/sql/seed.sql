INSERT INTO internships
(title, company, location, work_mode, internship_type, stipend, duration, description, eligibility, application_url, deadline)
VALUES
('Frontend Developer Intern', 'Northstar Labs', 'Bengaluru, India', 'Hybrid', 'Engineering', '₹15,000/month', '3 months', 'Assist with responsive web interfaces and accessibility improvements.', 'HTML, CSS, JavaScript fundamentals.', 'https://example.com/apply/frontend', '2027-02-15'),
('Python Developer Intern', 'Blue Oak Technologies', 'Chennai, India', 'On-site', 'Engineering', '₹12,000/month', '6 months', 'Build and test Python utilities and REST API integrations.', 'Python basics, Git, problem-solving.', 'https://example.com/apply/python', '2027-02-28'),
('Data Analyst Intern', 'BrightMetrics', 'Remote', 'Remote', 'Analytics', '₹10,000/month', '4 months', 'Clean datasets and prepare dashboards for internal teams.', 'SQL and spreadsheet fundamentals.', 'https://example.com/apply/data', '2027-03-10')
ON CONFLICT DO NOTHING;
