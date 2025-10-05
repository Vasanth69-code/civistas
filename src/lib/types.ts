export type IssueStatus = 'Reported' | 'In Progress' | 'Resolved';
export type IssueType = 'Pothole' | 'Garbage' | 'Streetlight' | 'Traffic' | 'Water' | 'Other';
export type IssueSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Issue {
  id: string;
  title: string;
  type: IssueType;
  status: IssueStatus;
  location: string;
  reportedAt: string;
  severity: IssueSeverity;
  reporter: string;
  imageUrl: string;
  imageHint: string;
}

export interface IssueReport {
  id: string;
  title: string;
  type: IssueType;
  status: IssueStatus;
  location: string;
  latitude: number;
  longitude: number;
  reportedAt: string;
  severity: IssueSeverity;
  reporter: string;
  imageUrl: string;
  imageHint: string;
  description: string;
  upvotes: number;
  comments: Comment[];
  category: IssueType;
  department: string;
  commentsCount: number;
}

export interface Comment {
  id: string;
  author: string;
  avatarUrl: string;
  avatarHint: string;
  text: string;
  createdAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: 'Award' | 'Star' | 'Flame';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  avatarHint: string;
  points: number;
  level: number;
  reportsCount: number;
  badges: string[]; // Array of badge IDs
}

export interface DashboardStats {
  total: number;
  resolved: number;
  pending: number;
}

export interface IssuesByCategory {
  name: string;
  count: number;
}
