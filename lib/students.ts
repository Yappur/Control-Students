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
  const { error } = await supabase.from("students").insert({
    nombre: parsed.data.nombre,
    apellido: parsed.data.apellido,
  });

  if (error) {
    return { error: error.message, success: false };
  }

  revalidatePath("/students");
  revalidatePath("/");

  return { error: null, success: true };
}