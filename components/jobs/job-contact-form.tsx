"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { userService } from "@/services"

interface JobContactFormProps {
  jobId: string
}

export default function JobContactForm({ jobId }: JobContactFormProps) {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resumeUrl: "",
    coverLetter: "",
  })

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
    fetchProfile()
  }, [user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Gửi đơn apply lên API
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
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        resumeUrl: "",
        coverLetter: "",
      })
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
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Input id="name" name="name" placeholder="Full name" value={formData.name} onChange={handleChange} required />
      </div>

      <div>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div>
        <Input
          id="resumeUrl"
          name="resumeUrl"
          placeholder="Resume URL"
          value={formData.resumeUrl}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <Textarea
          id="coverLetter"
          name="coverLetter"
          placeholder="Cover Letter (optional)"
          rows={4}
          value={formData.coverLetter}
          onChange={handleChange}
          className="min-h-[100px]"
        />
      </div>

      <Button type="submit" className="w-full bg-teal-500 hover:bg-teal-600" disabled={isSubmitting}>
        {isSubmitting ? "Applying..." : "Apply Now"}
      </Button>
    </form>
  )
}
