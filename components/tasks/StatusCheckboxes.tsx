"use client";

import { useState, useTransition } from "react";
import {
  toggleCoins,
  toggleFeedback,
  toggleIssue,
  type TaskStatusField,
} from "@/lib/tasks";

type Status = {
  feedback_done: boolean;
  issue_done: boolean;
  coins_done: boolean;
};

type Props = {
  studentTaskId: string;
  initial: Status;
};

const labels: Record<TaskStatusField, string> = {
  feedback_done: "Feedback realizado",
  issue_done: "Issue cargada",
  coins_done: "Coins entregadas",
};

const actions: Record<
  TaskStatusField,
  (studentTaskId: string, value: boolean) => Promise<void>
> = {
  feedback_done: toggleFeedback,
  issue_done: toggleIssue,
  coins_done: toggleCoins,
};

export function StatusCheckboxes({ initial, studentTaskId }: Props) {
  const [status, setStatus] = useState(initial);
  const [isPending, startTransition] = useTransition();

  function handleToggle(field: TaskStatusField) {
    const nextValue = !status[field];
    setStatus((current) => ({ ...current, [field]: nextValue }));

    startTransition(async () => {
      try {
        await actions[field](studentTaskId, nextValue);
      } catch {
        setStatus((current) => ({ ...current, [field]: !nextValue }));
      }
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(labels) as TaskStatusField[]).map((field) => (
        <label
          className={`flex h-9 items-center gap-2 rounded-md border px-3 text-xs font-medium transition ${
            status[field]
              ? "border-success bg-success text-white"
              : "border-foreground/30 text-foreground"
          } ${isPending ? "opacity-70" : ""}`}
          key={field}
        >
          <input
            checked={status[field]}
            className="sr-only"
            disabled={isPending}
            onChange={() => handleToggle(field)}
            type="checkbox"
          />
          <span aria-hidden>{status[field] ? "✓" : ""}</span>
          {labels[field]}
        </label>
      ))}
    </div>
  );
}
