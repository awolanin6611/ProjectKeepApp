export type ProjectPriority = "Low" | "Medium" | "High";

export interface TaskItem {
  id: string;
  title: string;
  done: boolean;
}

export interface HouseProject {
  id: string;
  title: string;
  room: string;
  priority: ProjectPriority;
  completed: boolean;
  deadline: string;
  notes: string;
  tasks: TaskItem[];
}

export interface ChatSuggestion {
  id: string;
  title: string;
  source: "YouTube" | "Pinterest" | "Tutorial";
  url: string;
}
