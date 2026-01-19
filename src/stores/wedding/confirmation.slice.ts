import { StateCreator } from "zustand";

export interface ConfirmationSlice {
  isConfirmed: boolean;

  setIsConfirmed: (value: boolean) => void;
}

export const creatConfirmSlice: StateCreator<ConfirmationSlice> = (set, get) => ({
  isConfirmed: false,

  setIsConfirmed: (value: boolean) => set({ isConfirmed: value })
})