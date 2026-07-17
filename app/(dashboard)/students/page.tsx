import { StudentForm } from "@/components/students/StudentForm";
import { FilterableStudentTable } from "@/components/students/FilterableStudentTable";
import { getStudents } from "@/lib/students";

export default async function StudentsPage() {
  const students = await getStudents();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Alumnos</h1>
        <p className="mt-2 text-sm text-foreground/70">
          Alta, edicion y consulta de alumnos cargados en el sistema.
        </p>
      </div>

      <StudentForm />
      <FilterableStudentTable students={students} />
    </section>
  );
}
