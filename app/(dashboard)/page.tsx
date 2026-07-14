import { getCounts } from "@/lib/dashboard";

const cards = [
  {
    label: "Alumnos",
    key: "students",
    accent: "border-foreground/20",
  },
  {
    label: "Tareas",
    key: "tasks",
    accent: "border-foreground/20",
  },
  {
    label: "Correcciones pendientes",
    key: "pendingCorrections",
    accent: "border-accent",
  },
  {
    label: "Correcciones completas",
    key: "completedCorrections",
    accent: "border-success",
  },
] as const;

export default async function DashboardPage() {
  const counts = await getCounts();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm text-foreground/70">
          Resumen general para revisar alumnos, tareas y estado de correcciones.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <article
            className={`rounded-md border-l-4 ${card.accent} bg-foreground/[0.03] p-4`}
            key={card.key}
          >
            <p className="text-sm font-medium text-foreground/70">
              {card.label}
            </p>
            <p className="mt-3 text-2xl font-semibold">{counts[card.key]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
