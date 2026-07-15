"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type Student = Database["public"]["Tables"]["students"]["Row"];

export type StudentFormState = {
  error: string | null;
  success: boolean;
};

const studentSchema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
  apellido: z.string().trim().min(1, "El apellido es obligatorio"),
});

const COMISION_DEFAULT = "Web24";

async function assignStudentToAllTasks(
  supabase: Awaited<ReturnType<typeof createClient>>,
  studentId: string,
) {
  const { data: tasks, error: tasksError } = await supabase
    .from("tasks")
    .select("id");

  if (tasksError) {
    throw new Error(tasksError.message);
  }

  if (tasks && tasks.length > 0) {
    const { error: assignError } = await supabase.from("student_tasks").insert(
      tasks.map((task) => ({
        student_id: studentId,
        task_id: task.id,
      })),
    );

    if (assignError) {
      throw new Error(assignError.message);
    }
  }
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("No autorizado");
  }

  return supabase;
}

export async function getStudents(): Promise<Student[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("apellido", { ascending: true })
    .order("nombre", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createStudent(
  _prevState: StudentFormState,
  formData: FormData,
): Promise<StudentFormState> {
  const parsed = studentSchema.safeParse({
    nombre: formData.get("nombre"),
    apellido: formData.get("apellido"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Revisa los campos del alumno",
      success: false,
    };
  }

  const supabase = await requireUser();
  const { data: student, error } = await supabase
    .from("students")
    .insert({
      nombre: parsed.data.nombre,
      apellido: parsed.data.apellido,
      comision: COMISION_DEFAULT,
    })
    .select("id")
    .single();

  if (error || !student) {
    return { error: error?.message ?? "No se pudo crear el alumno", success: false };
  }

  try {
    await assignStudentToAllTasks(supabase, student.id);
  } catch (assignError) {
    return {
      error:
        assignError instanceof Error
          ? assignError.message
          : "No se pudo asignar el alumno a las tareas",
      success: false,
    };
  }

  revalidatePath("/students");
  revalidatePath("/tasks");
  revalidatePath("/");

  return { error: null, success: true };
}

export async function updateStudent(
  _prevState: StudentFormState,
  formData: FormData,
): Promise<StudentFormState> {
  const studentId = String(formData.get("id") ?? "");

  if (!studentId) {
    return { error: "Falta el alumno", success: false };
  }

  const parsed = studentSchema.safeParse({
    nombre: formData.get("nombre"),
    apellido: formData.get("apellido"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Revisa los campos del alumno",
      success: false,
    };
  }

  const supabase = await requireUser();
  const { error } = await supabase
    .from("students")
    .update({
      nombre: parsed.data.nombre,
      apellido: parsed.data.apellido,
    })
    .eq("id", studentId);

  if (error) {
    return { error: error.message, success: false };
  }

  revalidatePath("/students");
  revalidatePath("/tasks");
  revalidatePath("/");

  return { error: null, success: true };
}

export async function deleteStudent(formData: FormData) {
  const studentId = String(formData.get("id") ?? "");

  if (!studentId) {
    throw new Error("Falta el alumno");
  }

  const supabase = await requireUser();
  const { error } = await supabase
    .from("students")
    .delete()
    .eq("id", studentId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/students");
  revalidatePath("/tasks");
  revalidatePath("/");
}