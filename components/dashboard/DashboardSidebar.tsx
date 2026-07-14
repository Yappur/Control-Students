"use client";

import { BookOpen, CheckSquare, Home, LogOut, Menu, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useAuth } from "@/context/auth-context";

const links = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/students", label: "Alumnos", icon: Users },
  { href: "/tasks", label: "Tareas", icon: CheckSquare },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function DashboardSidebar() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useAuth();

  function handleSignOut() {
    startTransition(async () => {
      await signOut();
      router.replace("/login");
      router.refresh();
    });
  }

  const content = (
    <>
      <div className="flex items-center gap-2 px-3 py-2 text-base font-semibold">
        <BookOpen aria-hidden className="h-5 w-5" />
        <span>Control de alumnos</span>
      </div>

      <nav className="mt-8 space-y-1">
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          const Icon = link.icon;

          return (
            <Link
              className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition ${
                active
                  ? "bg-foreground text-background"
                  : "text-foreground/70 hover:bg-foreground/10 hover:text-foreground"
              }`}
              href={link.href}
              key={link.href}
              onClick={() => setOpen(false)}
            >
              <Icon aria-hidden className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <button
        className="mt-auto flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-foreground/70 transition hover:bg-foreground/10 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isPending}
        onClick={handleSignOut}
        type="button"
      >
        <LogOut aria-hidden className="h-4 w-4" />
        {isPending ? "Cerrando..." : "Cerrar sesion"}
      </button>
    </>
  );

  return (
    <>
      <div className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-foreground/10 bg-background p-4 md:flex">
        {content}
      </div>

      <div className="sticky top-0 z-30 border-b border-foreground/10 bg-background md:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link className="text-sm font-semibold" href="/">
            Control de alumnos
          </Link>
          <button
            aria-label={open ? "Cerrar menu" : "Abrir menu"}
            className="rounded-md border border-foreground/15 p-2"
            onClick={() => setOpen((current) => !current)}
            type="button"
          >
            {open ? (
              <X aria-hidden className="h-4 w-4" />
            ) : (
              <Menu aria-hidden className="h-4 w-4" />
            )}
          </button>
        </div>
        {open ? <div className="flex min-h-64 flex-col p-4">{content}</div> : null}
      </div>
    </>
  );
}
