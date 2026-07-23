"use client";

import { useMemo, useState } from "react";
import { SearchInput } from "@/components/ui/SearchInput";
import { CompletedToggle } from "@/components/tasks/CompletedToggle";
import { StatusCheckboxes } from "@/components/tasks/StatusCheckboxes";
import { EmptyState } from "@/components/ui/EmptyState";
import type { TaskAssignment } from "@/lib/tasks";

function AssignmentRow({ assignment }: { assignment: TaskAssignment }) {
  const [completed, setCompleted] = useState(assignment.completed);

  return (
    <tr className="align-top transition hover:bg-foreground/5">
      <td className="px-4 py-3">
        <p className="font-medium">
          {assignment.student.apellido}, {assignment.student.nombre}
        </p>
        <p className="mt-1 text-xs text-foreground/70">
          {assignment.student.comision}
        </p>
      </td>
      <td className="px-4 py-3">
        <StatusCheckboxes
          initial={{
            feedback_done: assignment.feedback_done,
            issue_done: assignment.issue_done,
            coins_done: assignment.coins_done,
          }}
          onStatusChange={(_field, value) => {
            if (value) setCompleted(true);
          }}
          studentTaskId={assignment.id}
        />
      </td>
      <td className="px-4 py-3 text-right">
        <CompletedToggle
          completed={completed}
          initialCompleted={assignment.completed}
          onCompletedChange={setCompleted}
          studentTaskId={assignment.id}
        />
      </td>
    </tr>
  );
}

type Props = {
  assignments: TaskAssignment[];
};

function matchesQuery(assignment: TaskAssignment, query: string): boolean {
  const q = query.toLowerCase();
  return (
    assignment.student.nombre.toLowerCase().includes(q) ||
    assignment.student.apellido.toLowerCase().includes(q)
  );
}

export function FilterableAssignmentsTable({ assignments }: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return assignments;
    return assignments.filter((a) => matchesQuery(a, query));
  }, [assignments, query]);

  return (
    <div className="space-y-4">
      <SearchInput
        onChange={setQuery}
        placeholder="Buscar alumno por nombre o apellido..."
        value={query}
      />
      {filtered.length > 0 ? (
        <div className="overflow-hidden rounded-md border border-foreground/10">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-foreground/5 text-sm font-medium">
              <tr>
                <th className="px-4 py-3">Alumno</th>
                <th className="px-4 py-3">Correcciones</th>
                <th className="px-4 py-3 text-right">Completada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-foreground/10">
              {filtered.map((assignment) => (
                <AssignmentRow assignment={assignment} key={assignment.id} />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          description="No se encontraron alumnos con ese nombre o apellido."
          title="Sin resultados"
        />
      )}
    </div>
  );
}
