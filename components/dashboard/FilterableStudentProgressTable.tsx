"use client";

import { useMemo, useState } from "react";
import { SearchInput } from "@/components/ui/SearchInput";
import { StudentProgressTable } from "@/components/dashboard/StudentProgressTable";
import type { StudentProgress } from "@/lib/dashboard";

type Props = {
  students: StudentProgress[];
};

function matchesQuery(student: StudentProgress["student"], query: string): boolean {
  const q = query.toLowerCase();
  return (
    student.nombre.toLowerCase().includes(q) ||
    student.apellido.toLowerCase().includes(q)
  );
}

export function FilterableStudentProgressTable({ students }: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return students;
    return students.filter(({ student }) => matchesQuery(student, query));
  }, [students, query]);

  return (
    <div className="space-y-4">
      <SearchInput
        onChange={setQuery}
        placeholder="Buscar alumno por nombre o apellido..."
        value={query}
      />
      <StudentProgressTable students={filtered} />
    </div>
  );
}
