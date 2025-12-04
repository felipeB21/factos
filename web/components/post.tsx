"use client";
import { useState } from "react";
import { getUser } from "@/actions/auth";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "./ui/button";

interface PostFormProps {
  addPost: (post: {
    _id: string;
    content: string;
    user: { _id: string; name: string; username: string };
    createdAt: string;
    likes: string[];
    comments: string[];
  }) => void;
}

export default function PostForm({ addPost }: PostFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    const form = e.currentTarget as HTMLFormElement;

    try {
      const formData = new FormData(form);
      const content = formData.get("content");

      if (!content || typeof content !== "string") {
        setError("El contenido es requerido");
        setIsLoading(false);
        return;
      }

      const user = await getUser();
      if (!user) {
        setError("Debes iniciar sesión");
        setIsLoading(false);
        return;
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Error al publicar facto");
        setIsLoading(false);
        return;
      }

      addPost(data);

      form.reset();
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-1 mb-5">
      <Textarea
        name="content"
        placeholder="Escribe tu facto..."
        className="border p-2 rounded resize-none"
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Publicando..." : "Publicar"}
      </Button>
    </form>
  );
}
