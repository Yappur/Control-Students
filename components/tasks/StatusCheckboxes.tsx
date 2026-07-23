"use client";

import { useState, useTransition } from "react";
import { MessageSquare, AlertCircle, Coins } from "lucide-react";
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
  onStatusChange?: (field: TaskStatusField, value: boolean) => void;
};

const labels: Record<TaskStatusField, string> = {
  feedback_done: "Feedback",
  issue_done: "Issue",
  coins_done: "Coins",
};

const icons: Record<TaskStatusField, React.ComponentType<{ "aria-hidden"?: boolean; className?: string }>> = {
  feedback_done: MessageSquare,
  issue_done: AlertCircle,
  coins_done: Coins,
};

const actions: Record<
  TaskStatusField,
  (studentTaskId: string, value: boolean) => Promise<void>
> = {
  feedback_done: toggleFeedback,
  issue_done: toggleIssue,
  coins_done: toggleCoins,
};

export function StatusCheckboxes({
  initial,
  onStatusChange,
  studentTaskId,
}: Props) {
  const [status, setStatus] = useState(initial);
  const [isPending, startTransition] = useTransition();

  function handleToggle(field: TaskStatusField) {
    const nextValue = !status[field];
    setStatus((current) => ({ ...current, [field]: nextValue }));
    onStatusChange?.(field, nextValue);

    startTransition(async () => {
      try {
        await actions[field](studentTaskId, nextValue);
      } catch {
        setStatus((current) => ({ ...current, [field]: !nextValue }));
        onStatusChange?.(field, !nextValue);
      }
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(labels) as TaskStatusField[]).map((field) => {
        const Icon = icons[field];
        return (
          <label
            className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition ${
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
            <Icon aria-hidden className="h-3.5 w-3.5" />
            {labels[field]}
          </label>
        );
      })}
    </div>
  );
}
