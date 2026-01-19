import { createJSONStorage, type StateStorage } from "zustand/middleware";

const firebaseUrl = 'https://zustand-storage-9a3c8-default-rtdb.firebaseio.com/zustand'

// Creating custom storage to save in session storage
const storageApi: StateStorage = {
  getItem: async function (name: string): Promise<string | null> {
    try {
      const data = await fetch(`${firebaseUrl}/${name}.json`).then(res => res.json());
      return JSON.stringify(data);
    } catch (error) {
      throw error
    }
  },
  setItem: async function (name: string, value: string) {
    try {
      const data = await fetch(`${firebaseUrl}/${name}.json`, {
        method: 'PUT',
        body: value
      }).then(res => res.json());
      return data
    } catch (error) {
      throw error
    }
  },
  removeItem: function (name: string) {
    sessionStorage.removeItem(name);
  }
}

export const firebaseStorage = createJSONStorage(() => storageApi);