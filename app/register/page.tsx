"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    alert("El registro no está habilitado en esta app.");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <div className="w-full max-w-sm space-y-4 rounded-md border border-foreground/10 bg-foreground/[0.03] p-6">
        <h1 className="text-2xl font-semibold">Registro</h1>
        <p className="text-sm text-foreground/70">
          La creación de usuarios se gestiona desde el entorno de autenticación del proyecto.
        </p>
        <input
          className="h-11 w-full rounded-md border border-foreground/20 bg-background px-3 outline-none focus:border-foreground"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Usuario"
          value={email}
        />
        <input
          className="h-11 w-full rounded-md border border-foreground/20 bg-background px-3 outline-none focus:border-foreground"
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Contraseña"
          type="password"
          value={password}
        />
        <button
          className="h-11 w-full rounded-md bg-foreground px-4 text-sm font-semibold text-background transition hover:bg-foreground/85"
          onClick={register}
          type="button"
        >
          Registrarse
        </button>
      </div>
    </main>
  );
}
