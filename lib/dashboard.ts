import { createClient } from "@/lib/supabase/server";
import type { Student } from "@/lib/students";

type DashboardCounts = {
  students: number;
  tasks: number;
  pendingCorrections: number;
  completedCorrections: number;
  totalCoins: number;
};

export async function getCounts(): Promise<DashboardCounts> {
  const supabase = await createClient();

  const [
    { count: students, error: studentsError },
    { count: tasks, error: tasksError },
    { count: pendingCorrections, error: pendingError },
    { count: completedCorrections, error: completedError },
    { count: coinsGiven, error: coinsError },
  ] = await Promise.all([
    supabase.from("students").select("id", { count: "exact", head: true }),
    supabase.from("tasks").select("id", { count: "exact", head: true }),
    supabase
      .from("student_tasks")
      .select("id", { count: "exact", head: true })
      .eq("completed", false),
    supabase
      .from("student_tasks")
      .select("id", { count: "exact", head: true })
      .eq("completed", true),
    supabase
      .from("student_tasks")
      .select("id", { count: "exact", head: true })
      .eq("coins_done", true),
  ]);

  const error =
    studentsError ?? tasksError ?? pendingError ?? completedError ?? coinsError;

  if (error) {
    throw new Error(error.message);
  }

  return {
    students: students ?? 0,
    tasks: tasks ?? 0,
    pendingCorrections: pendingCorrections ?? 0,
    completedCorrections: completedCorrections ?? 0,
    totalCoins: (coinsGiven ?? 0) * 3,
  };
}

export type StudentProgress = {
  student: Student;
  totalTasks: number;
  completedTasks: number;
  percentage: number;
};

export async function getStudentProgress(): Promise<StudentProgress[]> {
  const supabase = await createClient();

  const { data: students, error: studentsError } = await supabase
    .from("students")
    .select("*")
    .order("apellido", { ascending: true })
    .order("nombre", { ascending: true });

  if (studentsError) {
    throw new Error(studentsError.message);
  }

  if (!students || students.length === 0) {
    return [];
  }

  const { data: studentTasks, error: tasksError } = await supabase
    .from("student_tasks")
    .select("student_id, completed");

  if (tasksError) {
    throw new Error(tasksError.message);
  }

  const taskCounts = new Map<string, { total: number; completed: number }>();

  for (const st of studentTasks ?? []) {
    const current = taskCounts.get(st.student_id) ?? { total: 0, completed: 0 };
    current.total += 1;
    if (st.completed) {
      current.completed += 1;
    }
    taskCounts.set(st.student_id, current);
  }

  return students.map((student) => {
    const counts = taskCounts.get(student.id) ?? { total: 0, completed: 0 };
    const percentage =
      counts.total > 0
        ? Math.round((counts.completed / counts.total) * 100)
        : 0;

    return {
      student,
      totalTasks: counts.total,
      completedTasks: counts.completed,
      percentage,
    };
  });
}
