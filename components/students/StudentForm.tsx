"use client";

import { useActionState, useEffect, useRef } from "react";
import { createStudent, type StudentFormState } from "@/lib/students";
import { SubmitButton } from "@/components/ui/SubmitButton";

const initialState: StudentFormState = {
  error: null,
  success: false,
};

export function StudentForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action] = useActionState(createStudent, initialState);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form
      action={action}
      className="space-y-4 rounded-md border border-foreground/10 bg-foreground/[0.03] p-4"
      ref={formRef}
    >
      <div>
        <h2 className="text-base font-semibold">Agregar alumno</h2>
        <p className="mt-1 text-sm text-foreground/70">
          Carga los datos basicos. Se asigna automaticamente a todas las tareas existentes.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          <span>Nombre</span>
          <input
            className="h-10 w-full rounded-md border border-foreground/20 bg-background px-3 outline-none focus:border-foreground"
            name="nombre"
            required
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          <span>Apellido</span>
          <input
            className="h-10 w-full rounded-md border border-foreground/20 bg-background px-3 outline-none focus:border-foreground"
            name="apellido"
            required
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton idleLabel="Crear alumno" pendingLabel="Creando..." />
        {state.error ? (
          <p className="text-sm font-medium text-accent">{state.error}</p>
        ) : null}
        {state.success ? (
          <p className="text-sm font-medium text-success">Alumno creado.</p>
        ) : null}
      </div>
    </form>
  );
}
