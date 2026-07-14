import { EmptyState } from "@/components/ui/EmptyState";
import type { Student } from "@/lib/students";

type Props = {
  students: Student[];
};

export function StudentTable({ students }: Props) {
  if (students.length === 0) {
    return (
      <EmptyState
        description="Cuando cargues alumnos, van a aparecer aca con su comision y datos basicos."
        title="Todavia no hay alumnos"
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-foreground/10">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-foreground/5 text-sm font-medium">
          <tr>
            <th className="px-4 py-3">Alumno</th>
            <th className="px-4 py-3">Comision</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-foreground/10">
          {students.map((student) => (
            <tr className="transition hover:bg-foreground/5" key={student.id}>
              <td className="px-4 py-3 font-medium">
                {student.apellido}, {student.nombre}
              </td>
              <td className="px-4 py-3">
                <span className="rounded-md bg-foreground/10 px-2 py-1 text-xs font-medium">
                  {student.comision}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
