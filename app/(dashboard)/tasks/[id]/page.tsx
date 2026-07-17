import { notFound } from "next/navigation";
import { FilterableAssignmentsTable } from "@/components/tasks/FilterableAssignmentsTable";
import { EmptyState } from "@/components/ui/EmptyState";
import { getTask, getTaskAssignments } from "@/lib/tasks";

export default async function TaskDetailPage({
  params,
}: PageProps<"/tasks/[id]">) {
  const { id } = await params;
  const [task, assignments] = await Promise.all([
    getTask(id),
    getTaskAssignments(id),
  ]);

  if (!task) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{task.nombre}</h1>
        <p className="mt-2 text-sm text-foreground/70">
          Seguimiento de correcciones y completado por alumno.
        </p>
      </div>

      {assignments.length > 0 ? (
        <FilterableAssignmentsTable assignments={assignments} />
      ) : (
        <EmptyState
          description="Carga alumnos en la seccion Alumnos para que queden asignados automaticamente a esta tarea."
          title="No hay alumnos asignados"
        />
      )}
    </section>
  );
}
