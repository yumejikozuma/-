export interface User {
  id: string;
  name: string;
  userType: 'student' | 'teacher' | 'parent';
  clubId: string;
  email: string;
}

export interface Report {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  content: string;
  images: string[];
  status: 'draft' | 'submitted' | 'approved' | 'published' | 'revision_requested';
  teacherComment?: string;
  submittedAt?: Date;
  approvedAt?: Date;
  publishedAt?: Date;
  readBy: string[];
  revisionNote?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'new_note' | 'approved' | 'published' | 'revision_requested';
  message: string;
  noteId: string;
  isRead: boolean;
  createdAt: Date;
}

export interface Club {
  id: string;
  name: string;
  description: string;
}