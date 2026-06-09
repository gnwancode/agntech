import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getAllTransactions } from "@/lib/db";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const transactions = await getAllTransactions();
  return NextResponse.json({ transactions });
}
