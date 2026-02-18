export type ProjectPhase =
  | 'kickoff'
  | 'concept'
  | 'schematic'
  | 'dd'
  | 'permitting'
  | 'ca'
  | 'handover';

export type DecisionStatus = 'draft' | 'pending' | 'approved' | 'changes_requested';

export interface DecisionOption {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  costDelta?: number;
  recommended?: boolean;
}

export interface Decision {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  options: DecisionOption[];
  status: DecisionStatus;
  publishedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
  costDelta?: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  clientName?: string;
  phase: ProjectPhase;
  phaseProgress?: number;
  decisionCheckpoints?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: string;
}

export interface MessageThread {
  id: string;
  resourceType: 'decision' | 'file' | 'task' | 'meeting';
  resourceId: string;
  messages: Message[];
  unreadCount: number;
}

export interface Message {
  id: string;
  body: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  read: boolean;
}

export interface PendingApproval {
  decisionId: string;
  decisionTitle: string;
  projectId: string;
  projectName: string;
  publishedAt: string;
}
