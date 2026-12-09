export type DocumentStatus =
  | 'approved'
  | 'processing'
  | 'failed'
  | 'retired';

export type DocumentCategory =
  | 'Academic Regulations'
  | 'Examinations & Grading'
  | 'Hostel & Campus Life'
  | 'Financial Aid & Scholarships'
  | 'Attendance & Leave';

export interface PolicyDocument {
  id: string;
  code: string;
  title: string;
  category: DocumentCategory;
  version: string;
  status: DocumentStatus;
  effectiveTerm: string;
  uploadedBy: string;
  updatedAt: string;
  chunkCount: number;
  fileSizeLabel: string;
  errorNote?: string;
}

