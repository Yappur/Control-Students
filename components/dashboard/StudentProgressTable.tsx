import { EmptyState } from "@/components/ui/EmptyState";
import type { StudentProgress } from "@/lib/dashboard";

type Props = {
  students: StudentProgress[];
};

function getProgressColor(percentage: number): string {
  if (percentage >= 80) return "bg-success";
  if (percentage >= 50) return "bg-foreground/60";
  return "bg-accent";
}

export function StudentProgressTable({ students }: Props) {
  if (students.length === 0) {
    return (
      <EmptyState
        description="Cuando existan alumnos y tareas asignadas, vas a ver su progreso aca."
        title="Todavia no hay datos de progreso"
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-foreground/10">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-foreground/5 text-sm font-medium">
          <tr>
            <th className="px-4 py-3">Alumno</th>
            <th className="px-4 py-3 text-center">Completadas</th>
            <th className="px-4 py-3 text-center">Total</th>
            <th className="px-4 py-3">Progreso</th>
            <th className="px-4 py-3 text-center">%</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-foreground/10">
          {students.map(({ student, totalTasks, completedTasks, percentage }) => (
            <tr className="transition hover:bg-foreground/5" key={student.id}>
              <td className="px-4 py-3 font-medium">
                {student.apellido}, {student.nombre}
              </td>
              <td className="px-4 py-3 text-center">{completedTasks}</td>
              <td className="px-4 py-3 text-center">{totalTasks}</td>
              <td className="px-4 py-3">
                <div className="h-2 w-full overflow-hidden rounded-full bg-foreground/10">
                  <div
                    className={`h-full rounded-full transition-all ${getProgressColor(percentage)}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </td>
              <td className="px-4 py-3 text-center font-medium">{percentage}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
