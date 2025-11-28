export type SubmissionAnswers = Record<string, string>;

export interface SubmissionRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  answers: SubmissionAnswers;
  file_urls: string[] | null;
  created_at: string;
}

export interface SubmissionPayload {
  name: string;
  email: string;
  phone: string;
  answers: SubmissionAnswers;
  files: string[];
}
