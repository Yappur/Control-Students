"use client";

import { useState, useTransition } from "react";
import { CheckCircle, Clock } from "lucide-react";
import { toggleTaskCompleted } from "@/lib/tasks";

type Props = {
  studentTaskId: string;
  initialCompleted: boolean;
  completed?: boolean;
  onCompletedChange?: (value: boolean) => void;
};

export function CompletedToggle({
  completed: controlledCompleted,
  initialCompleted,
  onCompletedChange,
  studentTaskId,
}: Props) {
  const [internalCompleted, setInternalCompleted] = useState(initialCompleted);
  const isControlled = controlledCompleted !== undefined;
  const completed = isControlled ? controlledCompleted : internalCompleted;
  const [isPending, startTransition] = useTransition();

  function setCompleted(value: boolean) {
    if (isControlled) {
      onCompletedChange?.(value);
    } else {
      setInternalCompleted(value);
    }
  }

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
