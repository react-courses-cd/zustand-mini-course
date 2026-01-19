import { createJSONStorage, type StateStorage } from "zustand/middleware";

// Creating custom storage to save in session storage
const storageApi: StateStorage = {
  getItem: function (name: string): string | null | Promise<string | null> {
    const data = sessionStorage.getItem(name);
    return data;
  },
  setItem: function (name: string, value: string) {
    sessionStorage.setItem(name, value);
  },
  removeItem: function (name: string) {
    sessionStorage.removeItem(name);
  }
}

export const customSessionStorage = createJSONStorage(() => storageApi);