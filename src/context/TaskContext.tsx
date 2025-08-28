import React, { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";

// Task interface
export interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  createdAt: Date;
  updatedAt: Date;
}

// Action types
type TaskAction =
  | { type: "ADD_TASK"; payload: Omit<Task, "id" | "createdAt" | "updatedAt"> }
  | { type: "UPDATE_TASK"; payload: { id: string; updates: Partial<Task> } }
  | { type: "DELETE_TASK"; payload: string }
  | { type: "SET_TASKS"; payload: Task[] };

// State interface
interface TaskState {
  tasks: Task[];
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  inProgressTasks: number;
}

// Context interface
interface TaskContextType {
  state: TaskState;
  addTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getTaskById: (id: string) => Task | undefined;
}

// Initial state
const initialState: TaskState = {
  tasks: [
    {
      id: "1",
      title: "Design Dashboard UI",
      description:
        "Create wireframes and mockups for the task management dashboard",
      status: "completed",
      priority: "high",
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date("2024-01-20"),
    },
    {
      id: "2",
      title: "Implement Authentication",
      description: "Set up user login and registration functionality",
      status: "in-progress",
      priority: "high",
      createdAt: new Date("2024-01-16"),
      updatedAt: new Date("2024-01-25"),
    },
    {
      id: "3",
      title: "Write Unit Tests",
      description: "Create comprehensive test suite for all components",
      status: "pending",
      priority: "medium",
      createdAt: new Date("2024-01-18"),
      updatedAt: new Date("2024-01-18"),
    },
    {
      id: "4",
      title: "Deploy to Production",
      description: "Set up CI/CD pipeline and deploy application",
      status: "pending",
      priority: "low",
      createdAt: new Date("2024-01-20"),
      updatedAt: new Date("2024-01-20"),
    },
  ],
  totalTasks: 0,
  completedTasks: 0,
  pendingTasks: 0,
  inProgressTasks: 0,
};

// Calculate stats
const calculateStats = (tasks: Task[]): TaskState => {
  return {
    tasks,
    totalTasks: tasks.length,
    completedTasks: tasks.filter((task) => task.status === "completed").length,
    pendingTasks: tasks.filter((task) => task.status === "pending").length,
    inProgressTasks: tasks.filter((task) => task.status === "in-progress")
      .length,
  };
};

// Reducer function
const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case "ADD_TASK": {
      const newTask: Task = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const newTasks = [...state.tasks, newTask];
      return calculateStats(newTasks);
    }
    case "UPDATE_TASK": {
      const newTasks = state.tasks.map((task) =>
        task.id === action.payload.id
          ? { ...task, ...action.payload.updates, updatedAt: new Date() }
          : task
      );
      return calculateStats(newTasks);
    }
    case "DELETE_TASK": {
      const newTasks = state.tasks.filter((task) => task.id !== action.payload);
      return calculateStats(newTasks);
    }
    case "SET_TASKS": {
      return calculateStats(action.payload);
    }
    default:
      return state;
  }
};

// Create context
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Provider component
export const TaskProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(
    taskReducer,
    calculateStats(initialState.tasks)
  );

  const addTask = (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
    dispatch({ type: "ADD_TASK", payload: task });
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    dispatch({ type: "UPDATE_TASK", payload: { id, updates } });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  const getTaskById = (id: string) => {
    return state.tasks.find((task) => task.id === id);
  };

  const value: TaskContextType = {
    state,
    addTask,
    updateTask,
    deleteTask,
    getTaskById,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

// Hook to use task context
export const useTask = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTask must be used within a TaskProvider");
  }
  return context;
};
