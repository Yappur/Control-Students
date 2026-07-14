import { TaskForm } from "@/components/tasks/TaskForm";
import { TaskTable } from "@/components/tasks/TaskTable";
import { getTasks } from "@/lib/tasks";

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Tareas</h1>
        <p className="mt-2 text-sm text-foreground/70">
          Listado de tareas disponibles para asignar y corregir.
        </p>
      </div>

      <TaskForm />
      <TaskTable tasks={tasks} />
    </section>
  );
}
