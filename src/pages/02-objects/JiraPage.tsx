import { useShallow } from 'zustand/shallow';
import { JiraTasks } from '../../components';
import { useTaskStore } from '../../stores/tasks/tasks.store';

export const JiraPage = () => {

  // const tasks = useTaskStore(state => state.tasks);
  const pendingTasks = useTaskStore(useShallow(state => state.getTaskByStatus('open')));
  const inProggressTasks = useTaskStore(useShallow(state => state.getTaskByStatus('in-progress')));
  const doneTasks = useTaskStore(useShallow(state => state.getTaskByStatus('done')));


  return (
    <>
      <h1>Tareas</h1>
      <p>Manejo de estado con objectos de Zustand</p>
      <hr />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <JiraTasks tasks={pendingTasks} title='Pendientes' status='open' />

        <JiraTasks tasks={inProggressTasks} title='Avanzando' status='in-progress' />

        <JiraTasks tasks={doneTasks} title='Terminadas' status='done' />

      </div>

    </>
  );
};