import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import dbConnect from "@/lib/db"
import Application from "@/models/Application"
import User from "@/models/User"
import Job from "@/models/Job"
import { authOptions } from "@/lib/auth"
import { z } from "zod"

// GET /api/applications - Get all applications (requires authentication)
export async function GET(request: Request) {
  await dbConnect()
  const { searchParams } = new URL(request.url)
  const jobId = searchParams.get("jobId")
  const status = searchParams.get("status")
  const query: any = {}
  if (jobId) query.job = jobId
  if (status) query.status = status

  // TẠM THỜI: Bỏ filter recruiter để trả về toàn bộ application
  // (Chỉ dùng cho mục đích test/debug)

  const applications = await Application.find(query).populate("job").populate("applicant")
  return NextResponse.json(applications)
}

// POST /api/applications - Submit a job application
export async function POST(request: Request) {
  try {
    await dbConnect()
    const session = await getServerSession(authOptions)
    const body = await request.json()
    // Validate application data
    const applicationSchema = z.object({
      jobId: z.string(),
      name: z.string().min(2).max(100),
      email: z.string().email(),
      phone: z.string().optional(),
      resumeUrl: z.string(),
      coverLetter: z.string().optional(),
    })
    const validatedData = applicationSchema.parse(body)
    // Find user (applicant)
    let applicant = null
    if (session?.user?.id) {
      applicant = await User.findById(session.user.id)
    } else {
      applicant = await User.findOne({ email: validatedData.email })
    }
    if (!applicant) {
      return NextResponse.json({ error: "Applicant not found" }, { status: 400 })
    }
    // Create application
    const newApp = await Application.create({
      job: validatedData.jobId,
      applicant: applicant._id,
      resume: validatedData.resumeUrl,
      coverLetter: validatedData.coverLetter,
      status: "pending",
      answers: [],
    })
    return NextResponse.json(newApp, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Failed to submit application" }, { status: 500 })
  }
}
