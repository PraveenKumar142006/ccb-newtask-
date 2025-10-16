import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id;
    let stage: string | undefined;
    let notes: string | undefined;
    let photoUrl: string | undefined;
    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const body = await req.json();
      stage = body.stage;
      notes = body.notes;
      photoUrl = body.photoUrl;
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const form = await req.formData();
      stage = String(form.get("stage") || "");
      notes = String(form.get("notes") || "");
    }
    await prisma.task.update({ where: { id }, data: { status: "IN_PROGRESS" } });
    await prisma.taskUpdate.create({ data: { taskId: id, stage, notes, photoUrl } });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Server error" }, { status: 500 });
  }
}
