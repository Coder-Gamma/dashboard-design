import { create } from "zustand";

type ProjectDialogState = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

export const useProjectDialogStore = create<ProjectDialogState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
