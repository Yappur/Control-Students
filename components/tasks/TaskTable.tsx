"use client";

import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/ui/EmptyState";
import { deleteTask, type Task } from "@/lib/tasks";

type Props = {
  tasks: Task[];
};

export function TaskTable({ tasks }: Props) {
  const router = useRouter();

  if (tasks.length === 0) {
    return (
      <EmptyState
        description="Cuando existan tareas, vas a poder abrirlas y ver el seguimiento de cada alumno."
        title="Todavia no hay tareas"
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-foreground/10">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-foreground/5 text-sm font-medium">
          <tr>
            <th className="px-4 py-3">Tarea</th>
            <th className="px-4 py-3">Creada</th>
            <th className="px-4 py-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-foreground/10">
          {tasks.map((task) => (
            <tr
              className="cursor-pointer transition hover:bg-foreground/5"
              key={task.id}
              onClick={() => router.push(`/tasks/${task.id}`)}
            >
              <td className="px-4 py-3 font-medium">{task.nombre}</td>
              <td className="px-4 py-3 text-foreground/70">
                {new Date(task.created_at).toLocaleDateString("es-AR")}
              </td>
              <td className="px-4 py-3 text-right">
                <form
                  action={deleteTask}
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={(event) => {
                    const confirmed = window.confirm(
                      `¿Eliminar la tarea "${task.nombre}"? Se borrarán también todas las asignaciones de alumnos.`,
                    );

                    if (!confirmed) {
                      event.preventDefault();
                    }
                  }}
                >
                  <input name="id" type="hidden" value={task.id} />
                  <button
              className="text-sm font-semibold cursor-pointer text-accent rounded-md px-3 py-1 transition hover:border-accent hover:bg-accent/5"
                    type="submit"
                  >
                    Eliminar
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
