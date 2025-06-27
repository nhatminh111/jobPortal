import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface Application {
  _id: string
  applicant: {
    name: string
    email: string
    profilePicture?: string
  }
  job: {
    title: string
  }
  status: string
  resume: string
  coverLetter?: string
  answers?: { question: string; answer: string }[]
  createdAt: string
}

export default function RecruiterApplicationsList() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Application | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch("/api/applications")
        if (!res.ok) throw new Error("Failed to fetch applications")
        const data = await res.json()
        setApplications(data)
      } catch (e) {
        setApplications([])
      } finally {
        setLoading(false)
      }
    }
    fetchApplications()
  }, [])

  const handleDetail = (app: Application) => {
    setSelected(app)
    setOpen(true)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!applications || applications.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No applications found.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Applicant</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Job</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Submitted</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">CV</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {applications.map((app) => (
            <tr key={app._id}>
              <td className="px-4 py-2 whitespace-nowrap">{app.applicant?.name || "-"}</td>
              <td className="px-4 py-2 whitespace-nowrap">{app.applicant?.email || "-"}</td>
              <td className="px-4 py-2 whitespace-nowrap">{app.job?.title || "-"}</td>
              <td className="px-4 py-2 whitespace-nowrap">
                <Badge variant={app.status === "pending" ? "secondary" : "default"}>{app.status}</Badge>
              </td>
              <td className="px-4 py-2 whitespace-nowrap">{new Date(app.createdAt).toLocaleDateString()}</td>
              <td className="px-4 py-2 whitespace-nowrap">
                <a href={app.resume} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Download</a>
              </td>
              <td className="px-4 py-2 whitespace-nowrap">
                <Button size="sm" variant="outline" onClick={() => handleDetail(app)}>Detail</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Application Detail</DialogTitle>
            <DialogDescription>
              Thông tin chi tiết đơn ứng tuyển
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-2">
              <div><b>Applicant:</b> {selected.applicant?.name}</div>
              <div><b>Email:</b> {selected.applicant?.email}</div>
              <div><b>Job:</b> {selected.job?.title}</div>
              <div><b>Status:</b> <Badge variant={selected.status === "pending" ? "secondary" : "default"}>{selected.status}</Badge></div>
              <div><b>Submitted:</b> {new Date(selected.createdAt).toLocaleString()}</div>
              <div><b>CV:</b> <a href={selected.resume} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Download</a></div>
              {selected.coverLetter && <div><b>Cover Letter:</b> <div className="whitespace-pre-line border p-2 rounded bg-gray-50">{selected.coverLetter}</div></div>}
              {selected.answers && selected.answers.length > 0 && (
                <div>
                  <b>Answers:</b>
                  <ul className="list-disc pl-5">
                    {selected.answers.map((ans, idx) => (
                      <li key={idx}><b>{ans.question}:</b> {ans.answer}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex justify-end pt-2">
                <DialogClose asChild>
                  <Button variant="secondary">Close</Button>
                </DialogClose>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 