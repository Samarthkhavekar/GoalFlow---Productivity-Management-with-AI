export interface Task {
  id: string;
  name: string;
  completed: boolean;
  startDate: string; // ISO string
  endDate: string;   // ISO string
}

export interface Phase {
  id: string;
  name: string;
  startDate: string; // ISO string (just date part)
  endDate: string;   // ISO string (just date part)
  tasks: Task[];
}

export interface Goal {
  id: string;
  name: string;
  deadline: string; // ISO string (just date part)
  phases: Phase[];
}

export type ViewType = 'Goals' | 'Today' | 'Profile' | 'Gemini' | 'Calendar' | 'Weekly' | 'Analytics';

export interface GoalRank {
    level: string;
    min: number;
    max: number;
    color: string;
}

export interface AuraTag {
    tag: string;
    min: number;
    color: string;
}
