---
name: gestion-alumnos-backend
description: Convenciones simples de backend (Supabase Auth, PostgreSQL, RLS básica, Server Actions, Auth Context, protección de rutas) para la app de gestión de alumnos, pensada para 2 usuarios admin sin necesidad de escalar. Usar SIEMPRE al tocar autenticación, el AuthContext, middleware de sesión, políticas RLS, migraciones SQL, la tabla profiles, o Server Actions que lean/escriban en Supabase.
---

# Backend — Supabase Auth + PostgreSQL

Contexto: 2 usuarios, ambos admin, sin alumnos con login, sin expectativa de agregar roles o permisos distintos a futuro. RLS se implementa igual, porque son datos de alumnos reales y es poco esfuerzo hacerlo bien desde el inicio — pero sin diseñar para roles que no existen.

## Auth Context

Un solo `AuthContext` y `AuthProvider` en `app/layout.tsx`, envolviendo toda la app. Expone `user`, `session`, `loading`, `signOut()`.

```tsx
// context/auth-context.tsx
"use client";
import { createContext, useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

type AuthContextType = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
  }

  return (
    <AuthContext.Provider value={{ user: session?.user ?? null, session, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
```

Un hook `useAuth()` hace `useContext(AuthContext)` y tira error si se usa fuera del provider.

## Protección de rutas

Un único guard, en el layout del grupo protegido — no se repite en cada página:

```tsx
// app/(dashboard)/layout.tsx
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return <>{children}</>;
}
```

Sumar `middleware.ts` en la raíz con el patrón estándar de `@supabase/ssr` para refrescar la sesión — es config estándar, se copia una vez y no se vuelve a tocar.

## Tabla `profiles`

1:1 con `auth.users`, autocompletada por trigger al registrarse (no a mano desde el frontend, para no dejar el perfil sin crear si algo falla a mitad de camino):

```sql
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null,
  apellido text not null,
  created_at timestamptz not null default now()
);

create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, nombre, apellido)
  values (new.id, new.raw_user_meta_data->>'nombre', new.raw_user_meta_data->>'apellido');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

Como los dos son siempre admin, no hace falta columna `rol` — se agrega el día que realmente exista una diferencia de permisos, no antes.

## Esquema completo

```sql
create table public.students (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  apellido text not null,
  email text,
  comision text not null,
  observaciones text,
  created_at timestamptz not null default now()
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  created_at timestamptz not null default now()
);

create table public.student_tasks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  task_id uuid not null references public.tasks(id) on delete cascade,
  feedback_done boolean not null default false,
  issue_done boolean not null default false,
  coins_done boolean not null default false,
  assigned_at timestamptz not null default now(),
  unique (student_id, task_id)
);
```

## Row Level Security — versión simple

Los dos usuarios tienen el mismo permiso sobre todo, así que una sola política por tabla alcanza. No hace falta diferenciar por usuario ni por rol:

```sql
alter table public.students enable row level security;
alter table public.tasks enable row level security;
alter table public.student_tasks enable row level security;
alter table public.profiles enable row level security;

create policy "authenticated full access" on public.students
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
-- misma política para tasks y student_tasks

create policy "users read own profile" on public.profiles
  for select using (auth.uid() = id);
```

Se habilita RLS en todas las tablas igual (es una sola línea por tabla), pero la política en sí es la más simple posible: "si estás logueado, podés todo". No diseñar políticas por comisión, por rol o por dueño de fila — no hay ese requisito hoy.

## Server Actions

Todas las mutaciones (crear alumno, asignar tarea, togglear estado) van en Server Actions dentro de `lib/students.ts` / `lib/tasks.ts`, no en API routes — no hay ningún consumidor externo que las necesite como endpoint HTTP.

## Qué evitar

- No insertar el perfil a mano desde el cliente; usar el trigger.
- No deshabilitar RLS — es una línea por tabla, no cuesta nada mantenerla aunque la política sea simple.
- No armar roles, permisos por comisión, ni columnas "por si después hace falta". Se agregan el día que aparezca el requisito real.