import { useUser } from "@clerk/react";

export type UserRole = "superadmin" | "admin" | "user";

export function useRole(): { role: UserRole; isAdmin: boolean; isSuperAdmin: boolean; isLoaded: boolean } {
  const { user, isLoaded } = useUser();
  const role = ((user?.publicMetadata as { role?: string })?.role ?? "user") as UserRole;
  return {
    role,
    isAdmin: role === "admin" || role === "superadmin",
    isSuperAdmin: role === "superadmin",
    isLoaded,
  };
}
