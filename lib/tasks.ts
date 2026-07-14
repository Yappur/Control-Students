"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import type { Student } from "@/lib/students";
import type { Database } from "@/types/database";

export type Task = Database["public"]["Tables"]["tasks"]["Row"];
export type StudentTask = Database["public"]["Tables"]["student_tasks"]["Row"];
export type TaskStatusField = "feedback_done" | "issue_done" | "coins_done";

export type TaskFormState = {
  error: string | null;
  success: boolean;
};

export type TaskAssignment = StudentTask & {
  student: Student;
};

export type AssignStudentsState = {
  error: string | null;
  success: boolean;
};

type AssignmentQueryRow = StudentTask & {
  students: Student | null;
};

const taskSchema = z.object({
  nombre: z.string().trim().min(1, "El nombre de la tarea es obligatorio"),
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

export async function createTask(
  _prevState: TaskFormState,
  formData: FormData,
): Promise<TaskFormState> {
  const parsed = taskSchema.safeParse({
    nombre: formData.get("nombre"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Revisa el nombre de la tarea",
      success: false,
    };
  }

  const supabase = await requireUser();
  const { data: task, error: taskError } = await supabase
    .from("tasks")
    .insert({ nombre: parsed.data.nombre })
    .select("id")
    .single();

  if (taskError || !task) {
    return { error: taskError?.message ?? "No se pudo crear la tarea", success: false };
  }

  const { data: students, error: studentsError } = await supabase
    .from("students")
    .select("id");

  if (studentsError) {
    return { error: studentsError.message, success: false };
  }

  if (students && students.length > 0) {
    const { error: assignError } = await supabase.from("student_tasks").insert(
      students.map((student) => ({
        task_id: task.id,
        student_id: student.id,
      })),
    );

    if (assignError) {
      return { error: assignError.message, success: false };
    }
  }

  revalidatePath("/tasks");
  revalidatePath("/");

  return { error: null, success: true };
}

export async function getTasks(): Promise<Task[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getTask(taskId: string): Promise<Task | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", taskId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getTaskAssignments(
  taskId: string,
): Promise<TaskAssignment[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("student_tasks")
    .select("*, students(*)")
    .eq("task_id", taskId)
    .order("assigned_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data as unknown as AssignmentQueryRow[])
    .filter(
      (row): row is AssignmentQueryRow & { students: Student } =>
        row.students !== null,
    )
    .map((row) => {
      const { students, ...assignment } = row;
      return {
        ...assignment,
        student: students,
      };
    });
}

export async function assignStudentsToTask(
  _prevState: AssignStudentsState,
  formData: FormData,
): Promise<AssignStudentsState> {
  const taskId = String(formData.get("taskId") ?? "");
  const studentIds = formData
    .getAll("studentIds")
    .map(String)
    .filter((id) => id.length > 0);

  if (!taskId) {
    return { error: "Falta la tarea", success: false };
  }

  if (studentIds.length === 0) {
    return { error: "Selecciona al menos un alumno", success: false };
  }

  const supabase = await requireUser();
  const { error } = await supabase.from("student_tasks").upsert(
    studentIds.map((studentId) => ({
      task_id: taskId,
      student_id: studentId,
    })),
    { onConflict: "student_id,task_id", ignoreDuplicates: true },
  );

  if (error) {
    return { error: error.message, success: false };
  }

  revalidatePath(`/tasks/${taskId}`);
  revalidatePath("/");

  return { error: null, success: true };
}

async function updateStatus(
  studentTaskId: string,
  field: TaskStatusField,
  value: boolean,
) {
  const supabase = await requireUser();
  const updatePayload = {
    [field]: value,
  } as Partial<
    Pick<
      Database["public"]["Tables"]["student_tasks"]["Update"],
      TaskStatusField
    >
  >;

  const { error } = await supabase
    .from("student_tasks")
    .update(updatePayload)
    .eq("id", studentTaskId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/tasks");
  revalidatePath("/");
}

export async function toggleFeedback(studentTaskId: string, value: boolean) {
  await updateStatus(studentTaskId, "feedback_done", value);
}

export async function toggleIssue(studentTaskId: string, value: boolean) {
  await updateStatus(studentTaskId, "issue_done", value);
}

export async function toggleCoins(studentTaskId: string, value: boolean) {
  await updateStatus(studentTaskId, "coins_done", value);
}

export async function toggleTaskCompleted(
  studentTaskId: string,
  value: boolean,
) {
  const supabase = await requireUser();
  const { error } = await supabase
    .from("student_tasks")
    .update({ completed: value })
    .eq("id", studentTaskId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/tasks");
  revalidatePath("/");
}
