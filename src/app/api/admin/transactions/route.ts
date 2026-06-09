import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getAllTransactions } from "@/lib/db";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const transactions = await getAllTransactions();
    return NextResponse.json({ transactions });
  } catch (e) {
    console.error("Failed to fetch transactions:", e);
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
}
