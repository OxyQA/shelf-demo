import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { deleteBook, setStatus } from "@/lib/books";
import { isStatus } from "@/lib/status";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const { id } = await params;
  const body = await request.json().catch(() => null);
  if (!isStatus(body?.status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const updated = await setStatus(user.id, id, body.status);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Context) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const { id } = await params;
  await deleteBook(id, user.id);
  return NextResponse.json({ ok: true });
}
