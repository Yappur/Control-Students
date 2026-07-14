import { createClient } from "@/lib/supabase/server";

type DashboardCounts = {
  students: number;
  tasks: number;
  pendingCorrections: number;
  completedCorrections: number;
};

export async function getCounts(): Promise<DashboardCounts> {
  const supabase = await createClient();

  const [
    { count: students, error: studentsError },
    { count: tasks, error: tasksError },
    { count: pendingCorrections, error: pendingError },
    { count: completedCorrections, error: completedError },
  ] = await Promise.all([
    supabase.from("students").select("id", { count: "exact", head: true }),
    supabase.from("tasks").select("id", { count: "exact", head: true }),
    supabase
      .from("student_tasks")
      .select("id", { count: "exact", head: true })
      .or("feedback_done.eq.false,issue_done.eq.false,coins_done.eq.false"),
    supabase
      .from("student_tasks")
      .select("id", { count: "exact", head: true })
      .eq("feedback_done", true)
      .eq("issue_done", true)
      .eq("coins_done", true),
  ]);

  const error = studentsError ?? tasksError ?? pendingError ?? completedError;

  if (error) {
    throw new Error(error.message);
  }

  return {
    students: students ?? 0,
    tasks: tasks ?? 0,
    pendingCorrections: pendingCorrections ?? 0,
    completedCorrections: completedCorrections ?? 0,
  };
}
