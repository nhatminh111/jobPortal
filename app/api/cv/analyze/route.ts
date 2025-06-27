import { NextResponse } from "next/server";

export async function POST(request: Request) {
  // Đọc file từ form-data (mock, chưa xử lý thật)
  // const formData = await request.formData();
  // const file = formData.get("file");

  // Trả về kết quả giả lập
  return NextResponse.json({ success: true, message: "CV analyzed (mock)!" });
}

export function GET() {
  // Không hỗ trợ GET
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405 });
} 