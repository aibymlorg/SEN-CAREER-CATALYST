
export enum UserRole {
  FUNDING_ORG = 'FUNDING_ORG',
  SERVICE_PROVIDER = 'SERVICE_PROVIDER',
  SCHOOL = 'SCHOOL',
  EMPLOYER = 'EMPLOYER',
  RESEARCHER = 'RESEARCHER'
}

export enum StudentStatus {
  INITIAL_ASSESSMENT = 'Assessment',
  MATCHING = 'Matching',
  INTERNSHIP = 'Internship',
  FEEDBACK = 'Feedback',
  POST_PROGRAM = 'Post-Program'
}

export interface Student {
  id: string;
  name: string;
  maskedName?: string;
  school: string;
  status: StudentStatus;
  advantageProfile?: string;
  history: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  requirements: string[];
}

export interface MatchResult {
  score: number;
  reasoning: string;
  fitCard: string;
}
