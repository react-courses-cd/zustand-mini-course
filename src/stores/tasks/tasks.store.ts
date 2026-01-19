import { create, StateCreator } from "zustand";
import { v4 as uuid } from 'uuid';
import { immer } from "zustand/middleware/immer";
// import { produce } from "immer";

import { Task, TaskStatus } from "../../interfaces";
import { devtools, persist } from "zustand/middleware";

interface TaskState {

  draggingTaskId?: string;
  tasks: Record<string, Task>;

  getTaskByStatus: (status: TaskStatus) => Task[];
  addTask: (title: string, status: TaskStatus) => void;

  setDraggingTaskId: (taskId: string) => void;
  removeDraggingTaskId: () => void;
  changeTaskStatus: (taskId: string, status: TaskStatus) => void;
  onTaskDrop: (status: TaskStatus) => void;
}

const storeApi: StateCreator<TaskState, [["zustand/immer", never]]> = (set, get) => ({

  draggingTaskId: undefined,
  tasks: {
    'ABC-1': { id: 'ABC-1', title: 'Task 1', status: 'open' },
    'ABC-2': { id: 'ABC-2', title: 'Task 2', status: 'in-progress' },
    'ABC-3': { id: 'ABC-3', title: 'Task 3', status: 'open' },
    'ABC-4': { id: 'ABC-4', title: 'Task 4', status: 'open' },
    'ABC-5': { id: 'ABC-5', title: 'Task 5', status: 'open' },
  },

  getTaskByStatus: (status: TaskStatus) => Object.values(get().tasks).filter(task => task.status === status),
  addTask: (title: string, status: TaskStatus) => {

    const newTask = { id: uuid(), title, status }

    set(state => {
      state.tasks[newTask.id] = newTask
    });

    //? Require npm i immer
    // set(produce((state: TaskState) => {
    //   state.tasks[newTask.id] = newTask
    // }));

    //? zustan's native way
    // set(state => ({
    //   tasks: {
    //     ...state.tasks,
    //     [newTask.id]: newTask
    //   }
    // }))
  },

  setDraggingTaskId: (taskId: string) => set({ draggingTaskId: taskId }),
  removeDraggingTaskId: () => set({ draggingTaskId: undefined }),
  changeTaskStatus: (taskId: string, status: TaskStatus) => {

    set(state => {
      state.tasks[taskId] = {
        ...state.tasks[taskId],
        status
      }
    });
  },
  onTaskDrop: (status: TaskStatus) => {
    const taskId = get().draggingTaskId;
    if (!taskId) return;

    get().changeTaskStatus(taskId, status);
    get().removeDraggingTaskId()
  }
});

export const useTaskStore = create<TaskState>()(
  devtools(
    persist(
      immer(storeApi),
      { name: 'tasks-storage' }
    )
  )
)