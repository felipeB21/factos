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

export async function getPostById({ _id }: { _id: string }) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${_id}`, {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Error al obtener post:", res.statusText);
      return [];
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error de conexión al obtener posts:", error);
    return [];
  }
}

export async function factoOfTheDay() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/day`, {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Error al obtener post:", res.statusText);
      return [];
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error de conexión al obtener posts:", error);
    return [];
  }
}
