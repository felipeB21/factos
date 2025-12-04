"use server";
import { getUser } from "@/actions/auth";
import Image from "next/image";
import Link from "next/link";
import { AuthDropdownMenu } from "./auth/drop-down";

export default async function Sidebar() {
  const user = await getUser();

  let initials = "";

  if (user) {
    const username = user.username;

    initials = username
      .split(" ")
      .map((word: string) => word[0])
      .join("")
      .toUpperCase();
  }

  return (
    <div className="sticky top-0 flex flex-col justify-between min-h-[90dvh]">
      <Link href={"/"}>
        <Image
          src={"/factos.png"}
          alt="Factos"
          width={100}
          height={100}
          className="w-auto h-auto"
          priority
        />
      </Link>
      {user ? (
        <AuthDropdownMenu user={user} initialName={initials} />
      ) : (
        <Link href={"/sign-in"}>Inicia sesión</Link>
      )}
    </div>
  );
}
