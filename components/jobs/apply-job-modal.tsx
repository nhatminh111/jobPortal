import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { userService } from "@/services"

interface ApplyJobModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  jobId: string
}

export default function ApplyJobModal({ open, onOpenChange, jobId }: ApplyJobModalProps) {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resumeUrl: "",
    coverLetter: "",
  })
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  // Tự động điền thông tin user từ profile
  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.id) {
        const profile = await userService.getUserProfile(user.id)
        setFormData((prev) => ({
          ...prev,
          name: profile.name || user.name || "",
          email: profile.email || user.email || "",
          phone: profile.phone || "",
          resumeUrl: profile.resumeUrl || "",
        }))
      }
    }
    if (open) fetchProfile()
  }, [user, open])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCvChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setIsUploading(true)
      try {
        const formDataUpload = new FormData()
        formDataUpload.append("file", file)
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formDataUpload,
        })
        if (!res.ok) {
          const errorData = await res.json()
          throw new Error(errorData.error || "Upload failed")
        }
        const data = await res.json()
        setFormData((prev) => ({ ...prev, resumeUrl: data.url }))
        setCvFile(file)
        toast({ title: "CV uploaded", description: "Your CV has been uploaded." })
      } catch (error) {
        toast({ title: "Upload Failed", description: "Failed to upload CV.", variant: "destructive" })
      } finally {
        setIsUploading(false)
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          resumeUrl: formData.resumeUrl,
          coverLetter: formData.coverLetter,
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || "Failed to apply for job")
      }
      toast({
        title: "Application sent!",
        description: "Your application has been submitted successfully.",
      })
      onOpenChange(false)
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: error instanceof Error ? error.message : "Your application couldn't be sent. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Apply for this job</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input id="name" name="name" placeholder="Full name" value={formData.name} onChange={handleChange} required />
          <Input id="email" name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <Input id="phone" name="phone" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
          <div>
            <label className="block mb-1 font-medium">CV/Resume</label>
            <Input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp" onChange={handleCvChange} disabled={isUploading} />
            {formData.resumeUrl && (
              <a href={formData.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-teal-500 text-sm mt-1 block">View uploaded CV</a>
            )}
          </div>
          <Textarea id="coverLetter" name="coverLetter" placeholder="Cover Letter (optional)" rows={4} value={formData.coverLetter} onChange={handleChange} className="min-h-[100px]" />
          <Button type="submit" className="w-full bg-teal-500 hover:bg-teal-600" disabled={isSubmitting || isUploading}>
            {isSubmitting ? "Applying..." : "Apply Now"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
} 