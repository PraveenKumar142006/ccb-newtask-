import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/app/api/notifications/email";

export async function POST(req: Request) {
  try {
    const { assignedToId, name, category, priority, shortNotes } = await req.json();
    if (!assignedToId || !name) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    const task = await prisma.task.create({
      data: { assignedToId, name, category, priority, shortNotes },
      include: { assignedTo: true },
    });
    await prisma.notification.create({
      data: {
        recipientId: assignedToId,
        type: "TASK_ASSIGNED",
        message: `New task assigned: ${task.name}`,
        data: { taskId: task.id },
      },
    });
    await sendEmail({
      to: task.assignedTo.email,
      subject: `New Task Assigned: ${task.name}`,
      html: `<p>You have a new task: <b>${task.name}</b></p><p>Priority: ${task.priority}</p>`,
    });
    return NextResponse.json({ ok: true, id: task.id });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Server error" }, { status: 500 });
  }
}
