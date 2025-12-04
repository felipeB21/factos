"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInForm() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const identity = formData.get("email") as string;
      const password = formData.get("password") as string;

      if (!identity || !password) {
        setError("Completa todos los campos");
        setIsLoading(false);
        return;
      }

      const isEmail = identity.includes("@");
      const endpoint = isEmail
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/auth/sign-in/email`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/auth/sign-in/username`;

      const res = await fetch(endpoint, {
        method: "POST",
        credentials: "include", // importante para recibir la cookie
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: isEmail ? identity : undefined,
          username: isEmail ? undefined : identity,
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || "Error al iniciar sesión");
        return;
      }

      router.push("/"); // redirigir si login exitoso
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-5xl uppercase font-bold font-sans">
        Los{" "}
        <span className="bg-yellow-500/50 py-1 px-3 font-mono lowercase">
          factos
        </span>{" "}
        del día
      </h1>

      <h5 className="text-3xl my-5 font-semibold">Inicia Sesión</h5>

      <form onSubmit={handleSubmit} className="font-sans flex flex-col gap-4">
        <div>
          <Label htmlFor="email">Email o Username</Label>
          <Input
            name="email"
            id="email"
            placeholder="joe@gmail.com o @joe2"
            required
          />
        </div>

        <div>
          <Label htmlFor="password">Contraseña</Label>
          <Input
            name="password"
            id="password"
            type="password"
            placeholder="********"
            required
          />
        </div>

        {error && (
          <p className="text-red-500 font-mono text-sm mt-2">{error}</p>
        )}

        <Button type="submit" className="w-full mt-4" disabled={isLoading}>
          {isLoading ? "Ingresando..." : "Iniciar Sesión"}
        </Button>
      </form>

      <div className="font-mono text-xs mt-5">
        <p>¿Todavía no tienes una cuenta?</p>
        <Link href="/sign-up" className="text-blue-400 hover:underline">
          Regístrate
        </Link>
      </div>
    </div>
  );
}
