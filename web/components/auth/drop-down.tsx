"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { logout } from "@/actions/auth";

interface User {
  name: string;
  username: string;
}

export function AuthDropdownMenu({
  user,
  initialName,
}: {
  user: User;
  initialName: string;
}) {
  async function handleLogout() {
    await logout();
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className=" outline-0">
          <Avatar>
            <AvatarFallback>{initialName}</AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        <DropdownMenuLabel>
          <div>
            <p>{user.name}</p>
            <p className="text-xs text-stone-400">@{user.username}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>Profile</DropdownMenuItem>

          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <button onSubmit={handleLogout}>Cerrar sesión</button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
