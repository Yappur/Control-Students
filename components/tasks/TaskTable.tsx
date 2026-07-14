import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Task } from "@/lib/tasks";

type Props = {
  tasks: Task[];
};

export function TaskTable({ tasks }: Props) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        description="Cuando existan tareas en Supabase, vas a poder abrirlas y asignar alumnos."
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
            <th className="px-4 py-3 text-right">Accion</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-foreground/10">
          {tasks.map((task) => (
            <tr className="transition hover:bg-foreground/5" key={task.id}>
              <td className="px-4 py-3 font-medium">{task.nombre}</td>
              <td className="px-4 py-3 text-foreground/70">
                {new Date(task.created_at).toLocaleDateString("es-AR")}
              </td>
              <td className="px-4 py-3 text-right">
                <Link className="text-sm font-semibold underline" href={`/tasks/${task.id}`}>
                  Abrir
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
