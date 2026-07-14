"use client";

import { useActionState, useEffect, useRef } from "react";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { createTask, type TaskFormState } from "@/lib/tasks";

const initialState: TaskFormState = {
  error: null,
  success: false,
};

export function TaskForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action] = useActionState(createTask, initialState);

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
        <h2 className="text-base font-semibold">Crear tarea</h2>
        <p className="mt-1 text-sm text-foreground/70">
          Al crear una tarea, queda asignada automaticamente a todos los alumnos cargados.
        </p>
      </div>

      <label className="block space-y-2 text-sm font-medium">
        <span>Nombre de la tarea</span>
        <input
          className="h-10 w-full rounded-md border border-foreground/20 bg-background px-3 outline-none focus:border-foreground"
          name="nombre"
          placeholder="Correccion de Parcial"
          required
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton idleLabel="Crear tarea" pendingLabel="Creando..." />
        {state.error ? (
          <p className="text-sm font-medium text-accent">{state.error}</p>
        ) : null}
        {state.success ? (
          <p className="text-sm font-medium text-success">Tarea creada.</p>
        ) : null}
      </div>
    </form>
  );
}
