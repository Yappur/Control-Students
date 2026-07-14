export default async function TaskDetailPage({
  params,
}: PageProps<"/tasks/[id]">) {
  const { id } = await params;

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Detalle de tarea</h1>
      <p className="text-sm text-foreground/70">
        La tarea {id} tendrá el listado de alumnos asignados y sus tres estados.
      </p>
    </section>
  );
}
