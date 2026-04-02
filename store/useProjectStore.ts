import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ProjectStatus = "To Do" | "In Progress" | "Review" | "Completed";

export type Project = {
  id: string;
  name: string;
  client: string;
  deadline: string;
  budget: string;
  status: ProjectStatus;
  progress: number;
  teamMemberIds: string[];
  createdAt: string;
};

export type CreateProjectInput = {
  name: string;
  client: string;
  deadline: string;
  budget: string;
  teamMemberIds: string[];
};

interface ProjectState {
  projects: Project[];
  addProject: (input: CreateProjectInput) => void;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set) => ({
      projects: [],

      addProject: (input) =>
        set((state) => ({
          projects: [
            {
              id: crypto.randomUUID(),
              name: input.name.trim(),
              client: input.client,
              deadline: input.deadline,
              budget: input.budget,
              status: "To Do",
              progress: 0,
              teamMemberIds: input.teamMemberIds,
              createdAt: new Date().toISOString(),
            },
            ...state.projects,
          ],
        })),
    }),
    {
      name: "project-storage",
    },
  ),
);
