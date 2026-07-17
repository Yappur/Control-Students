"use client";

import { useMemo, useState } from "react";
import { SearchInput } from "@/components/ui/SearchInput";
import { StudentTable } from "@/components/students/StudentTable";
import type { Student } from "@/lib/students";

type Props = {
  students: Student[];
};

function matchesQuery(student: Student, query: string): boolean {
  const q = query.toLowerCase();
  return (
    student.nombre.toLowerCase().includes(q) ||
    student.apellido.toLowerCase().includes(q)
  );
}

export function FilterableStudentTable({ students }: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return students;
    return students.filter((student) => matchesQuery(student, query));
  }, [students, query]);

  return (
    <div className="space-y-4">
      <SearchInput
        onChange={setQuery}
        placeholder="Buscar alumno por nombre o apellido..."
        value={query}
      />
      <StudentTable students={filtered} />
    </div>
  );
}
