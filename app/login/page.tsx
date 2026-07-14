"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const supabase = createClient();
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      router.replace("/");
      router.refresh();
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <form
        className="w-full max-w-sm space-y-5 rounded-md border border-foreground/10 bg-foreground/[0.03] p-6"
        onSubmit={login}
      >
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
          <p className="text-sm text-foreground/70">
            Acceso interno para profesores.
          </p>
        </div>

        <label className="block space-y-2 text-sm font-medium">
          <span>Email</span>
          <input
            className="h-11 w-full rounded-md border border-foreground/20 bg-background px-3 outline-none focus:border-foreground"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="profesor@email.com"
            required
            type="email"
            value={email}
          />
        </label>

        <label className="block space-y-2 text-sm font-medium">
          <span>Contraseña</span>
          <input
            className="h-11 w-full rounded-md border border-foreground/20 bg-background px-3 outline-none focus:border-foreground"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
        </label>

        {error ? <p className="text-sm font-medium text-accent">{error}</p> : null}

        <button
          className="h-11 w-full rounded-md bg-foreground px-4 text-sm font-semibold text-background transition hover:bg-foreground/85 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending}
          type="submit"
        >
          {isPending ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </main>
  );
}
