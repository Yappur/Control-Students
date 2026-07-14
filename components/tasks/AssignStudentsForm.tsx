"use client";

import { useActionState } from "react";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { Student } from "@/lib/students";
import {
  assignStudentsToTask,
  type AssignStudentsState,
} from "@/lib/tasks";

type Props = {
  taskId: string;
  students: Student[];
  assignedStudentIds: string[];
};

const initialState: AssignStudentsState = {
  error: null,
  success: false,
};

export function AssignStudentsForm({
  assignedStudentIds,
  students,
  taskId,
}: Props) {
  const [state, action] = useActionState(assignStudentsToTask, initialState);
  const availableStudents = students.filter(
    (student) => !assignedStudentIds.includes(student.id),
  );

  return (
    <form
      action={action}
      className="space-y-4 rounded-md border border-foreground/10 bg-foreground/[0.03] p-4"
    >
      <input name="taskId" type="hidden" value={taskId} />
      <div>
        <h2 className="text-base font-semibold">Asignar alumnos</h2>
        <p className="mt-1 text-sm text-foreground/70">
          Selecciona uno o varios alumnos para sumarlos a esta tarea.
        </p>
      </div>

      {availableStudents.length > 0 ? (
        <select
          className="min-h-36 w-full rounded-md border border-foreground/20 bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
          multiple
          name="studentIds"
        >
          {availableStudents.map((student) => (
            <option key={student.id} value={student.id}>
              {student.apellido}, {student.nombre} - {student.comision}
            </option>
          ))}
        </select>
      ) : (
        <p className="text-sm text-foreground/70">
          Todos los alumnos cargados ya estan asignados a esta tarea.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton idleLabel="Asignar seleccionados" pendingLabel="Asignando..." />
        {state.error ? (
          <p className="text-sm font-medium text-accent">{state.error}</p>
        ) : null}
        {state.success ? (
          <p className="text-sm font-medium text-success">Alumnos asignados.</p>
        ) : null}
      </div>
    </form>
  );
}
