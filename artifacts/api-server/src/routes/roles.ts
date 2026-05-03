import { Router } from "express";
import { clerkClient, getAuth } from "@clerk/express";
import { requireSuperAdmin, requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/admin/me", requireAuth, async (req, res) => {
  const auth = getAuth(req);
  const userId = auth!.userId!;
  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const role = (user.publicMetadata as { role?: string })?.role ?? "user";
  return res.json({
    userId,
    email: user.emailAddresses[0]?.emailAddress,
    firstName: user.firstName,
    lastName: user.lastName,
    role,
  });
});

router.get("/admin/users", requireSuperAdmin, async (req, res) => {
  const client = await clerkClient();
  const { data: users } = await client.users.getUserList({ limit: 100 });
  return res.json(
    users.map((u) => ({
      id: u.id,
      email: u.emailAddresses[0]?.emailAddress,
      firstName: u.firstName,
      lastName: u.lastName,
      role: (u.publicMetadata as { role?: string })?.role ?? "user",
      createdAt: u.createdAt,
    })),
  );
});

router.post("/admin/set-role", requireSuperAdmin, async (req, res) => {
  const { userId, role } = req.body as { userId: string; role: string };
  if (!userId || !["admin", "user", "superadmin"].includes(role)) {
    return res.status(400).json({ error: "Invalid userId or role" });
  }
  const client = await clerkClient();
  await client.users.updateUserMetadata(userId, {
    publicMetadata: { role },
  });
  return res.json({ success: true, userId, role });
});

export default router;
