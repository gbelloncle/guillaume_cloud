export type IdeaStatus = 'draft' | 'submitted' | 'in_review' | 'approved' | 'rejected' | 'implemented';

export type IdeaCategory =
  | 'product'
  | 'engineering'
  | 'design'
  | 'marketing'
  | 'operations'
  | 'other';

export interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: IdeaCategory;
  status: IdeaStatus;
  author: string;
  votes: number;
  votedBy: string[];
  tags: string[];
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

export type SortField = 'createdAt' | 'votes' | 'title' | 'updatedAt';
export type SortOrder = 'asc' | 'desc';

export interface Filters {
  search: string;
  status: IdeaStatus | 'all';
  category: IdeaCategory | 'all';
  sortField: SortField;
  sortOrder: SortOrder;
}
