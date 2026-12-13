// SAMPLE DATA ONLY. Replace with real n8n responses in Phase 6.
export const sampleRoles = [
  {
    id: 'java', label: 'Java developer', score: 82,
    skills: [['Java', true], ['Spring Boot', true], ['Oracle SQL', true], ['JWT', true], ['REST APIs', true], ['Docker', false]],
  },
  {
    id: 'react', label: 'React developer', score: 56,
    skills: [['JavaScript', true], ['HTML and CSS', true], ['REST APIs', true], ['React', false], ['TypeScript', false], ['Testing', false]],
  },
  {
    id: 'data', label: 'Data analyst', score: 41,
    skills: [['SQL', true], ['Oracle SQL', true], ['Excel', false], ['Python', false], ['Power BI', false], ['Statistics', false]],
  },
]

export const sampleActivity = [
  { title: 'Resume analysed', detail: 'resume.pdf', when: 'Today' },
  { title: 'Job description analysed', detail: 'Java developer role', when: 'Yesterday' },
  { title: 'Interview questions prepared', detail: 'Technical round', when: '3 days ago' },
]
