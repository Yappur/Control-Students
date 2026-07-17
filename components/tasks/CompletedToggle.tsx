"use client";

import { useState, useTransition } from "react";
import { CheckCircle, Clock } from "lucide-react";
import { toggleTaskCompleted } from "@/lib/tasks";

type Props = {
  studentTaskId: string;
  initialCompleted: boolean;
};

export function CompletedToggle({
  initialCompleted,
  studentTaskId,
}: Props) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [isPending, startTransition] = useTransition();

  function handleToggle() {
    const nextValue = !completed;
    setCompleted(nextValue);

    startTransition(async () => {
      try {
        await toggleTaskCompleted(studentTaskId, nextValue);
      } catch {
        setCompleted(!nextValue);
      }
    });
  }

  return (
    <button
      className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 ${
        completed
          ? "border-success bg-success text-white"
          : "border-accent text-accent"
      }`}
      disabled={isPending}
      onClick={handleToggle}
      type="button"
    >
      {completed ? (
        <CheckCircle aria-hidden className="h-3.5 w-3.5" />
      ) : (
        <Clock aria-hidden className="h-3.5 w-3.5" />
      )}
      {completed ? "Completada" : "Pendiente"}
    </button>
  );
}
