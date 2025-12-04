"use server";
import Link from "next/link";
import { verifySession } from "@/actions/auth";

export default async function FooterLoginPrompt() {
  const session = await verifySession();

  if (session) return null;

  return (
    <footer className="fixed bottom-0 w-full bg-gray-100 py-3 flex justify-center items-center shadow-inner">
      <p className="text-sm">
        <span className="font-semibold">Inicia sesión</span> para dar likes o
        postear.{" "}
        <Link href="/sign-in" className="text-blue-500 underline">
          Inicia sesión
        </Link>
      </p>
    </footer>
  );
}
