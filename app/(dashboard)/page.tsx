import { getCounts, getStudentProgress } from "@/lib/dashboard";
import { CorrectionPieChart } from "@/components/dashboard/CorrectionPieChart";
import { FilterableStudentProgressTable } from "@/components/dashboard/FilterableStudentProgressTable";
import Image from "next/image";

export default async function DashboardPage() {
  const [counts, studentProgress] = await Promise.all([
    getCounts(),
    getStudentProgress(),
  ]);

  const { totalCoins } = counts;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm text-foreground/70">
          Resumen general para revisar alumnos, tareas y estado de correcciones.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <article className="flex items-center justify-center rounded-md border border-foreground/10 bg-foreground/[0.03] p-4">
          <div className="flex flex-col items-center justify-center">
            <p className="text-sm font-medium text-foreground/70">Alumnos</p>
            <p className="mt-3 text-4xl font-bold">{counts.students}</p>
          </div>
        </article>
        <article className="flex items-center justify-center rounded-md border border-foreground/10 bg-foreground/[0.03] p-4">
          <div className="flex flex-col items-center justify-center">
            <p className="text-sm font-medium text-foreground/70">Tareas</p>
            <p className="mt-3 text-4xl font-bold">{counts.tasks}</p>
          </div>
        </article>
        {/* <CorrectionPieChart
          colors={["#E8465E", "#10935B"]}
          data={[
            { name: "Pendientes", value: counts.pendingCorrections },
            { name: "Corregidas", value: counts.completedCorrections },
          ]}
          title="Estado de correcciones"
        /> */}
        <CorrectionPieChart
          colors={["#10613e", "#e87746"]}
          data={[
            { name: "Completadas", value: counts.completedCorrections },
            { name: "Pendientes", value: counts.pendingCorrections },
          ]}
          title="Tareas completadas"
        />
        <article className="flex items-center justify-center rounded-md border border-foreground/10 bg-foreground/[0.03] p-4">
          <div className="flex flex-col items-center Sjustify-center">
            <Image
              className="my-4"
              src="/rollingcoin.webp"
              alt="Coin"
              width={80}
              height={80}
            />
            <p className="text-sm font-medium text-foreground/70">Coins Otorgadas</p>
            <p className="mt-3 text-4xl font-bold">{totalCoins}</p>
          </div>
        </article>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Progreso de alumnos</h2>
        <FilterableStudentProgressTable students={studentProgress} />
      </div>
    </section>
  );
}
