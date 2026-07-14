import { notFound } from "next/navigation";
import { AssignStudentsForm } from "@/components/tasks/AssignStudentsForm";
import { CompletedToggle } from "@/components/tasks/CompletedToggle";
import { StatusCheckboxes } from "@/components/tasks/StatusCheckboxes";
import { EmptyState } from "@/components/ui/EmptyState";
import { getStudents } from "@/lib/students";
import { getTask, getTaskAssignments } from "@/lib/tasks";

export default async function TaskDetailPage({
  params,
}: PageProps<"/tasks/[id]">) {
  const { id } = await params;
  const [task, assignments, students] = await Promise.all([
    getTask(id),
    getTaskAssignments(id),
    getStudents(),
  ]);

  if (!task) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{task.nombre}</h1>
        <p className="mt-2 text-sm text-foreground/70">
          Alumnos asignados, estados de correccion y completado manual.
        </p>
      </div>

      <AssignStudentsForm
        assignedStudentIds={assignments.map(
          (assignment: (typeof assignments)[number]) => assignment.student_id,
        )}
        students={students}
        taskId={task.id}
      />

      {assignments.length > 0 ? (
        <div className="overflow-hidden rounded-md border border-foreground/10">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-foreground/5 text-sm font-medium">
              <tr>
                <th className="px-4 py-3">Alumno</th>
                <th className="px-4 py-3">Correcciones</th>
                <th className="px-4 py-3 text-right">Completada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-foreground/10">
              {assignments.map((assignment) => (
                <tr
                  className="align-top transition hover:bg-foreground/5"
                  key={assignment.id}
                >
                  <td className="px-4 py-3">
                    <p className="font-medium">
                      {assignment.student.apellido}, {assignment.student.nombre}
                    </p>
                    <p className="mt-1 text-xs text-foreground/70">
                      {assignment.student.comision}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusCheckboxes
                      initial={{
                        feedback_done: assignment.feedback_done,
                        issue_done: assignment.issue_done,
                        coins_done: assignment.coins_done,
                      }}
                      studentTaskId={assignment.id}
                    />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <CompletedToggle
                      initialCompleted={assignment.completed}
                      studentTaskId={assignment.id}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          description="Asignale alumnos para empezar a registrar feedback, issue, coins y completado."
          title="No hay alumnos asignados"
        />
      )}
    </section>
  );
}
