"use client";

import { useActionState, useEffect, useState } from "react";
import { SubmitButton } from "@/components/ui/SubmitButton";
import {
  deleteStudent,
  updateStudent,
  type Student,
  type StudentFormState,
} from "@/lib/students";

type Props = {
  student: Student;
};

const initialState: StudentFormState = {
  error: null,
  success: false,
};

export function StudentTableRow({ student }: Props) {
  const [editing, setEditing] = useState(false);
  const [state, action] = useActionState(updateStudent, initialState);

  useEffect(() => {
    if (state.success) {
      setEditing(false);
    }
  }, [state.success]);

  if (editing) {
    return (
      <tr className="bg-foreground/[0.03]">
        <td className="px-4 py-3" colSpan={3}>
          <form action={action} className="space-y-3">
            <input name="id" type="hidden" value={student.id} />
            <div className="grid gap-3 md:grid-cols-2">
              <label className="space-y-1 text-sm font-medium">
                <span>Nombre</span>
                <input
                  className="h-9 w-full rounded-md border border-foreground/20 bg-background px-3 text-sm outline-none focus:border-foreground"
                  defaultValue={student.nombre}
                  name="nombre"
                  required
                />
              </label>
              <label className="space-y-1 text-sm font-medium">
                <span>Apellido</span>
                <input
                  className="h-9 w-full rounded-md border border-foreground/20 bg-background px-3 text-sm outline-none focus:border-foreground"
                  defaultValue={student.apellido}
                  name="apellido"
                  required
                />
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SubmitButton idleLabel="Guardar" pendingLabel="Guardando..." />
              <button
                className="h-9 rounded-md border border-foreground/20 px-3 text-sm font-medium transition hover:bg-foreground/5"
                onClick={() => setEditing(false)}
                type="button"
              >
                Cancelar
              </button>
              {state.error ? (
                <p className="text-sm font-medium text-accent">{state.error}</p>
              ) : null}
            </div>
          </form>
        </td>
      </tr>
    );
  }

  return (
    <tr className="transition hover:bg-foreground/5">
      <td className="px-4 py-3 font-medium">
        {student.apellido}, {student.nombre}
      </td>
      <td className="px-4 py-3">
        <span className="rounded-md bg-foreground/10 px-2 py-1 text-xs font-medium">
          {student.comision}
        </span>
      </td>
      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end gap-2">
          <button
            className="text-sm font-semibold bg-success cursor-pointer text-white rounded-md px-3 py-1 transition hover:bg-success-hover"
            onClick={() => setEditing(true)}
            type="button"
          >
            Editar
          </button>
          <form
            action={deleteStudent}
            onSubmit={(event) => {
              const confirmed = window.confirm(
                `¿Eliminar a ${student.apellido}, ${student.nombre}? Se borraran tambien sus asignaciones en todas las tareas.`,
              );

              if (!confirmed) {
                event.preventDefault();
              }
            }}
          >
            <input name="id" type="hidden" value={student.id} />
            <button
              className="text-sm font-semibold cursor-pointer text-accent rounded-md px-3 py-1 transition hover:border-accent hover:bg-accent/5"
              type="submit"
            >
              Eliminar
            </button>
          </form>
        </div>
      </td>
    </tr>
  );
}
