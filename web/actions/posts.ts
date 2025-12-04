"use server";

export async function getAllPosts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Error al obtener posts:", res.statusText);
      return [];
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error de conexión al obtener posts:", error);
    return [];
  }
}
