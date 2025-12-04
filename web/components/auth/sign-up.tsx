"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpForm() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData(e.currentTarget);
      const payload = {
        name: formData.get("name"),
        username: formData.get("username"),
        email: formData.get("email"),
        password: formData.get("password"),
      };

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/sign-up/email`,
        {
          method: "POST",
          credentials: "include", // IMPORTANTE para enviar/recibir cookies
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || "Error al crear la cuenta");
        return;
      }

      // Redirigir al usuario a la página principal después del registro
      router.push("/");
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
          Factos
        </span>{" "}
        del día
      </h1>
      <h5 className="text-3xl my-5 font-semibold">Únete Hoy</h5>

      <form onSubmit={handleSubmit} className="font-sans flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Label htmlFor="name">Nombre</Label>
            <Input name="name" id="name" placeholder="Joe" required />
          </div>
          <div className="flex-1">
            <Label htmlFor="username">Username</Label>
            <Input name="username" id="username" placeholder="@joe2" required />
          </div>
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            name="email"
            id="email"
            type="email"
            placeholder="joe@gmail.com"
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
          {isLoading ? "Creando..." : "Crear Cuenta"}
        </Button>
      </form>

      <div className="font-mono text-xs mt-5">
        <p>¿Ya tienes una cuenta?</p>
        <Link href="/sign-in" className="text-blue-400 hover:underline">
          Iniciar sesión
        </Link>
      </div>
    </div>
  );
}
