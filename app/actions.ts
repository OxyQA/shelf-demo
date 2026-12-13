"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSession, endSession, requireUser, verifyPassword } from "@/lib/auth";
import { addBook } from "@/lib/books";
import { sql } from "@/lib/db";

export async function signIn(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const rows = await sql<{ id: string; password_hash: string }>(
    "SELECT id, password_hash FROM users WHERE email = $1",
    [email],
  );
  const user = rows[0];
  if (!user || !verifyPassword(password, user.password_hash)) redirect("/login?error=1");
  await createSession(user.id);
  redirect("/");
}

export async function signOut(): Promise<void> {
  await endSession();
  redirect("/login");
}

export async function addBookAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const title = String(formData.get("title") ?? "").trim().slice(0, 200);
  const author = String(formData.get("author") ?? "").trim().slice(0, 200);
  if (!title || !author) return;
  await addBook(user.id, title, author);
  revalidatePath("/");
}
