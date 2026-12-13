import { FileText, ScanSearch, GitCompareArrows, Mic, MessageCircle } from 'lucide-react'

// One list drives the landing page, sidebar, dashboard and routes.
export const tools = [
  {
    path: '/resume-analyzer', name: 'Resume Analyzer', icon: FileText,
    summary: 'Upload a PDF resume and get a report that checks its claims against what the resume actually says.',
    input: 'A PDF resume', output: ['Strengths and gaps', 'Fact validation warnings', 'Suggested improvements'],
  },
  {
    path: '/jd-analyzer', name: 'JD Analyzer', icon: ScanSearch,
    summary: 'Paste a job description to see what the role really asks for and what to prepare.',
    input: 'Company and job description', output: ['Required skills', 'Responsibilities', 'Topics to prepare'],
  },
  {
    path: '/resume-matcher', name: 'Resume and JD Matcher', icon: GitCompareArrows,
    summary: 'Compare your resume with a job and see which skills match and which are missing.',
    input: 'Resume, company and job description', output: ['Match score', 'Matching skills', 'Missing skills'],
  },
  {
    path: '/interview-prep', name: 'Interview Prep', icon: Mic,
    summary: 'Practise technical and HR questions written for the role you are applying to.',
    input: 'Resume, job description and interview type', output: ['Technical questions', 'HR questions', 'Preparation notes'],
  },
  {
    path: '/career-chat', name: 'Career Chat', icon: MessageCircle,
    summary: 'Ask anything about your career. Your question is routed to the right tool.',
    input: 'Your question', output: ['A direct answer', 'Next steps'],
  },
]
