import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** In development the password is "evmandi-admin" unless ADMIN_PASSWORD is set. In production it must be set. */
export function adminPassword() {
  return process.env.ADMIN_PASSWORD || (process.env.NODE_ENV === "production" ? "" : "evmandi-admin");
}

const token = (pw: string) => createHash("sha256").update(`evmandi-admin:${pw}`).digest("hex");

export async function isAdmin() {
  const pw = adminPassword();
  if (!pw) return false;
  const c = (await cookies()).get("evm_admin")?.value || "";
  const want = token(pw);
  return c.length === want.length && timingSafeEqual(Buffer.from(c), Buffer.from(want));
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function login(pw: string) {
  const real = adminPassword();
  if (!real || pw !== real) return false;
  (await cookies()).set("evm_admin", token(real), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/admin", maxAge: 60 * 60 * 24 * 14 });
  return true;
}
