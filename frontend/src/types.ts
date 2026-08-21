export type TaskStatus = 'todo' | 'in_progress' | 'done';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string | null;
  tags: string[];
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface TaskDraft {
  title: string;
  description: string;
  dueDate: string | null;
  tags: string[];
}

export interface TaskFilter {
  status?: TaskStatus;
  search?: string;
  tag?: string;
}