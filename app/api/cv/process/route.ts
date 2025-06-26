import { NextResponse } from "next/server";

export async function POST(request: Request) {
  return NextResponse.json({ success: true, message: "CV processed (mock)!" });
}

export function GET() {
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405 });
} 