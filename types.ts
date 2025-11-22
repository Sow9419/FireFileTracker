
export enum TaskType {
  CONFIG = 'Config',
  UI = 'UI',
  PAGE = 'Page',
  LOGIC = 'Logic',
  LAYOUT = 'Layout',
  COMPONENT = 'Component',
  CSS = 'CSS',
  // Backend Types
  DATABASE = 'Database',
  SECURITY = 'Security',
  SERVER_ACTION = 'Server Action',
  AI_FLOW = 'AI Flow',
  SERVERLESS = 'Serverless',
}

export interface TaskHistory {
  date: string;
  action: 'completed' | 'uncompleted';
}

export interface Task {
  id: string;
  title: string;
  type: TaskType;
  details: string;
  backendDep: string; // Used for "Frontend Sync" in backend roadmap
  isCompleted: boolean;
  notes?: string;
  history?: TaskHistory[];
}

export interface Phase {
  id: number;
  title: string;
  objective: string;
  tasks: Task[];
}

export interface RoadmapData {
  phases: Phase[];
}
