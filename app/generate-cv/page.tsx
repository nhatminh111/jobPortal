"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/components/ui/use-toast"
import { ChevronLeft, ChevronRight, Plus, Trash2, Download, Share, FileText, Wand2, Library } from "lucide-react"
import CVTemplateLibrary from "@/components/cv/cv-template-library"
import CVPreview from "@/components/cv/cv-preview"
import { generateCV, generateFieldContent } from "@/services/cvService"
import type { CVTemplate } from "@/types/interfaces"
import { useAuth } from "@/hooks/use-auth"
import { userService } from "@/services/userService"
// @ts-ignore
import html2pdf from "html2pdf.js"

interface FormSection {
  id: string
  title: string
  fields: FormField[]
}

interface FormField {
  id: string
  label: string
  type: "text" | "textarea" | "date" | "email" | "tel" | "file"
  placeholder: string
  value: string
}

export default function GenerateCVPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("cv-template")
  const [currentStep, setCurrentStep] = useState(0)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedCV, setGeneratedCV] = useState<any>(null)
  const [aiPrompt, setAiPrompt] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState<CVTemplate | null>(null)
  const [isGeneratingField, setIsGeneratingField] = useState<string | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string>("")
  const [profile, setProfile] = useState<any>(null)
  const cvPreviewRef = useRef<HTMLDivElement>(null)
  const [canDownload, setCanDownload] = useState(false)
  const [isExportingPDF, setIsExportingPDF] = useState(false)

  const [sections, setSections] = useState<FormSection[]>([
    {
      id: "personal",
      title: "Personal Details",
      fields: [
        { id: "avatar", label: "Profile Picture", type: "file", placeholder: "Upload your profile picture", value: "" },
        { id: "name", label: "Full Name", type: "text", placeholder: "John Doe", value: "" },
        { id: "email", label: "Email Address", type: "email", placeholder: "john@example.com", value: "" },
        { id: "phone", label: "Phone Number", type: "tel", placeholder: "+1 (555) 123-4567", value: "" },
        { id: "location", label: "Location", type: "text", placeholder: "New York, USA", value: "" },
        {
          id: "summary",
          label: "Professional Summary",
          type: "textarea",
          placeholder: "A brief summary of your professional background and goals...",
          value: "",
        },
      ],
    },
    {
      id: "experience",
      title: "Work Experience",
      fields: [
        { id: "job-title-1", label: "Job Title", type: "text", placeholder: "Software Engineer", value: "" },
        { id: "company-1", label: "Company", type: "text", placeholder: "Acme Inc.", value: "" },
        { id: "location-1", label: "Location", type: "text", placeholder: "San Francisco, CA", value: "" },
        { id: "start-date-1", label: "Start Date", type: "date", placeholder: "2020-01", value: "" },
        { id: "end-date-1", label: "End Date", type: "date", placeholder: "2023-01", value: "" },
        {
          id: "description-1",
          label: "Description",
          type: "textarea",
          placeholder: "Describe your responsibilities and achievements...",
          value: "",
        },
      ],
    },
    {
      id: "education",
      title: "Education",
      fields: [
        {
          id: "degree",
          label: "Degree",
          type: "text",
          placeholder: "Bachelor of Science in Computer Science",
          value: "",
        },
        { id: "institution", label: "Institution", type: "text", placeholder: "University of Technology", value: "" },
        { id: "location-edu", label: "Location", type: "text", placeholder: "Boston, MA", value: "" },
        { id: "start-date-edu", label: "Start Date", type: "date", placeholder: "2016-09", value: "" },
        { id: "end-date-edu", label: "End Date", type: "date", placeholder: "2020-05", value: "" },
      ],
    },
    {
      id: "skills",
      title: "Skills",
      fields: [
        {
          id: "skills-list",
          label: "Skills",
          type: "textarea",
          placeholder: "List your skills separated by commas (e.g., JavaScript, React, Node.js, Project Management)",
          value: "",
        },
      ],
    },
  ])

  useEffect(() => {
    if (user?.id) {
      fetch(`/api/profiles/${user.id}`)
        .then(res => res.json())
        .then(data => {
          if (data && !data.error) setProfile(data)
        })
    }
  }, [user])

  const handleFieldChange = (sectionId: string, fieldId: string, value: string | File) => {
    if (fieldId === "avatar" && value instanceof File) {
      if (value.size > 2 * 1024 * 1024) {
        toast({ title: "File Too Large", description: "Profile picture must be under 2MB.", variant: "destructive" })
        return
      }
      if (!value.type.startsWith("image/")) {
        toast({ title: "Invalid File Type", description: "Please upload an image file (JPEG, PNG, etc.).", variant: "destructive" })
        return
      }
      setAvatarFile(value)
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string)
        setSections((prevSections) =>
          prevSections.map((section) => {
            if (section.id === sectionId) {
              return { ...section, fields: section.fields.map((field) => field.id === fieldId ? { ...field, value: reader.result as string } : field) }
            }
            return section
          }),
        )
      }
      reader.readAsDataURL(value)
    } else {
      setSections((prevSections) =>
        prevSections.map((section) => {
          if (section.id === sectionId) {
            return { ...section, fields: section.fields.map((field) => field.id === fieldId ? { ...field, value: value as string } : field) }
          }
          return section
        }),
      )
    }
  }

  const handleGenerateFieldContent = async (sectionId: string, fieldId: string) => {
    const section = sections.find((s) => s.id === sectionId)
    const field = section?.fields.find((f) => f.id === fieldId)

    if (!field) return

    // Check profile data first
    if (profile) {
      let profileValue: string | undefined = undefined
      if (sectionId === "personal") {
        if (fieldId === "name" && profile.user?.name) profileValue = profile.user.name
        if (fieldId === "email" && profile.user?.email) profileValue = profile.user.email
        if (fieldId === "phone" && profile.phone) profileValue = profile.phone
        if (fieldId === "location" && profile.location) profileValue = profile.location
        if (fieldId === "summary" && profile.bio) profileValue = profile.bio
        if (fieldId === "avatar" && profile.profilePicture) profileValue = profile.profilePicture
      }
      if (sectionId === "skills" && fieldId === "skills-list" && profile.skills?.length) profileValue = profile.skills.join(", ")
      if (sectionId === "education" && profile.education?.length) {
        const edu = profile.education[0]
        if (fieldId === "degree" && edu.degree) profileValue = edu.degree
        if (fieldId === "institution" && edu.institution) profileValue = edu.institution
        if (fieldId === "location-edu" && edu.location) profileValue = edu.location
        if (fieldId === "start-date-edu" && edu.startDate) profileValue = new Date(edu.startDate).toISOString().slice(0, 7)
        if (fieldId === "end-date-edu" && edu.endDate) profileValue = new Date(edu.endDate).toISOString().slice(0, 7)
      }
      if (sectionId === "experience" && profile.experience?.length) {
        const exp = profile.experience[0]
        if (fieldId === "job-title-1" && exp.title) profileValue = exp.title
        if (fieldId === "company-1" && exp.company) profileValue = exp.company
        if (fieldId === "location-1" && exp.location) profileValue = exp.location
        if (fieldId === "start-date-1" && exp.startDate) profileValue = new Date(exp.startDate).toISOString().slice(0, 7)
        if (fieldId === "end-date-1" && exp.endDate) profileValue = new Date(exp.endDate).toISOString().slice(0, 7)
        if (fieldId === "description-1" && exp.description) profileValue = exp.description
      }
      if (profileValue) {
        handleFieldChange(sectionId, fieldId, profileValue)
        toast({
          title: "Filled from Profile",
          description: `Đã lấy dữ liệu từ hồ sơ cá nhân cho trường ${field.label}.`,
        })
        return
      }
    }

    setIsGeneratingField(fieldId)

    try {
      // Get context from other filled fields
      const context = sections.reduce((acc, section) => {
        const sectionData = section.fields.reduce((fieldAcc, field) => {
          if (field.value) {
            return { ...fieldAcc, [field.id]: field.value }
          }
          return fieldAcc
        }, {})
        return { ...acc, [section.id]: sectionData }
      }, {})

      const result = await generateFieldContent(fieldId, field.label, context)

      if (result && result.content) {
        handleFieldChange(sectionId, fieldId, result.content)
        toast({
          title: "Content Generated",
          description: `AI-generated content for ${field.label} has been added.`,
        })
      }
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate content. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGeneratingField(null)
    }
  }

  const addExperienceSection = () => {
    const experienceSection = sections.find((section) => section.id === "experience")
    if (!experienceSection) return

    const newIndex = experienceSection.fields.length / 6 + 1
    const newFields = [
      { id: `job-title-${newIndex}`, label: "Job Title", type: "text", placeholder: "Software Engineer", value: "" },
      { id: `company-${newIndex}`, label: "Company", type: "text", placeholder: "Acme Inc.", value: "" },
      { id: `location-${newIndex}`, label: "Location", type: "text", placeholder: "San Francisco, CA", value: "" },
      { id: `start-date-${newIndex}`, label: "Start Date", type: "date", placeholder: "2020-01", value: "" },
      { id: `end-date-${newIndex}`, label: "End Date", type: "date", placeholder: "2023-01", value: "" },
      {
        id: `description-${newIndex}`,
        label: "Description",
        type: "textarea",
        placeholder: "Describe your responsibilities and achievements...",
        value: "",
      },
    ] as FormField[]

    setSections((prevSections) =>
      prevSections.map((section) => {
        if (section.id === "experience") {
          return {
            ...section,
            fields: [...section.fields, ...newFields],
          }
        }
        return section
      }),
    )
  }

  const removeExperienceSection = (index: number) => {
    setSections((prevSections) =>
      prevSections.map((section) => {
        if (section.id === "experience") {
          const startIdx = index * 6
          const endIdx = startIdx + 6
          return {
            ...section,
            fields: section.fields.filter((_, idx) => idx < startIdx || idx >= endIdx),
          }
        }
        return section
      }),
    )
  }

  const handleNext = () => {
    if (currentStep < sections.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSelectTemplate = (template: CVTemplate) => {
    setSelectedTemplate(template)
    toast({
      title: "Template Selected",
      description: `You've selected the ${template.name} template.`,
    })
  }

  const handleGenerateCV = async () => {
    if (!selectedTemplate) {
      toast({
        title: "Template Required",
        description: "Please select a CV template first.",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)
    setCanDownload(false)

    const minLoading = new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      // Format the data for CV generation
      const formData = sections.reduce((acc, section) => {
        const sectionData = section.fields.reduce((fieldAcc, field) => {
          return { ...fieldAcc, [field.id]: field.value }
        }, {})
        return { ...acc, [section.id]: sectionData }
      }, {})

      // Call the CV generation service
      const result = await generateCV({
        data: formData,
        templateId: selectedTemplate.id,
      })

      setGeneratedCV(result)

      toast({
        title: "CV Generated Successfully",
        description: "Your CV has been generated. You can now download or share it.",
      })

      const personalSection = sections.find(s => s.id === "personal");
      const nameField = personalSection?.fields.find(f => f.id === "name");
      const newName = nameField?.value?.trim();
      if (user && newName && typeof user.id === 'string' && newName !== profile?.user?.name) {
        await userService.updateUser(user.id, { name: newName });
      }

      await minLoading;
      setCanDownload(true);
    } catch (error) {
      toast({
        title: "CV Generation Failed",
        description: "There was an error generating your CV. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateWithAI = async () => {
    if (!profile) {
      toast({
        title: "No Profile Data",
        description: "You need to complete your profile before using AI Resume Builder.",
        variant: "destructive",
      });
      return;
    }

    // Build lại sections từ profile (giống logic icon generate with ai)
    const newSections = [
      {
        id: "personal",
        title: "Personal Details",
        fields: [
          { id: "avatar", label: "Profile Picture", type: "file", placeholder: "Upload your profile picture", value: profile?.profilePicture || "" },
          { id: "name", label: "Full Name", type: "text", placeholder: "John Doe", value: profile?.user?.name || "" },
          { id: "email", label: "Email Address", type: "email", placeholder: "john@example.com", value: profile?.user?.email || "" },
          { id: "phone", label: "Phone Number", type: "tel", placeholder: "+1 (555) 123-4567", value: profile?.phone || "" },
          { id: "location", label: "Location", type: "text", placeholder: "New York, USA", value: profile?.location || "" },
          { id: "summary", label: "Professional Summary", type: "textarea", placeholder: "A brief summary of your professional background and goals...", value: aiPrompt },
        ],
      },
      {
        id: "experience",
        title: "Work Experience",
        fields: profile?.experience?.length ? profile.experience.flatMap((exp: any, idx: number) => [
          { id: `job-title-${idx+1}`, label: "Job Title", type: "text", placeholder: "Software Engineer", value: exp.title || "" },
          { id: `company-${idx+1}`, label: "Company", type: "text", placeholder: "Acme Inc.", value: exp.company || "" },
          { id: `location-${idx+1}`, label: "Location", type: "text", placeholder: "San Francisco, CA", value: exp.location || "" },
          { id: `start-date-${idx+1}`, label: "Start Date", type: "date", placeholder: "2020-01", value: exp.startDate ? new Date(exp.startDate).toISOString().slice(0,7) : "" },
          { id: `end-date-${idx+1}`, label: "End Date", type: "date", placeholder: "2023-01", value: exp.endDate ? new Date(exp.endDate).toISOString().slice(0,7) : "" },
          { id: `description-${idx+1}`, label: "Description", type: "textarea", placeholder: "Describe your responsibilities and achievements...", value: exp.description || "" },
        ]) : [
          { id: "job-title-1", label: "Job Title", type: "text", placeholder: "Software Engineer", value: "" },
          { id: "company-1", label: "Company", type: "text", placeholder: "Acme Inc.", value: "" },
          { id: "location-1", label: "Location", type: "text", placeholder: "San Francisco, CA", value: "" },
          { id: "start-date-1", label: "Start Date", type: "date", placeholder: "2020-01", value: "" },
          { id: "end-date-1", label: "End Date", type: "date", placeholder: "2023-01", value: "" },
          { id: "description-1", label: "Description", type: "textarea", placeholder: "Describe your responsibilities and achievements...", value: "" },
        ],
      },
      {
        id: "education",
        title: "Education",
        fields: profile?.education?.length ? profile.education.flatMap((edu: any, idx: number) => [
          { id: "degree", label: "Degree", type: "text", placeholder: "Bachelor of Science in Computer Science", value: edu.degree || "" },
          { id: "institution", label: "Institution", type: "text", placeholder: "University of Technology", value: edu.institution || "" },
          { id: "location-edu", label: "Location", type: "text", placeholder: "Boston, MA", value: edu.location || "" },
          { id: "start-date-edu", label: "Start Date", type: "date", placeholder: "2016-09", value: edu.startDate ? new Date(edu.startDate).toISOString().slice(0,7) : "" },
          { id: "end-date-edu", label: "End Date", type: "date", placeholder: "2020-05", value: edu.endDate ? new Date(edu.endDate).toISOString().slice(0,7) : "" },
        ]) : [
          { id: "degree", label: "Degree", type: "text", placeholder: "Bachelor of Science in Computer Science", value: "" },
          { id: "institution", label: "Institution", type: "text", placeholder: "University of Technology", value: "" },
          { id: "location-edu", label: "Location", type: "text", placeholder: "Boston, MA", value: "" },
          { id: "start-date-edu", label: "Start Date", type: "date", placeholder: "2016-09", value: "" },
          { id: "end-date-edu", label: "End Date", type: "date", placeholder: "2020-05", value: "" },
        ],
      },
      {
        id: "skills",
        title: "Skills",
        fields: [
          { id: "skills-list", label: "Skills", type: "textarea", placeholder: "List your skills separated by commas (e.g., JavaScript, React, Node.js, Project Management)", value: profile?.skills?.join(", ") || "" },
        ],
      },
    ];

    setSections(newSections);
    setActiveTab("cv-template");
    toast({
      title: "Auto-filled from your profile!",
      description: "You can review and edit your CV before downloading.",
    });
  }

  const handleDownloadCV = async () => {
    if (!cvPreviewRef.current) return
    setIsExportingPDF(true)
    await new Promise((resolve) => setTimeout(resolve, 100)) // Đảm bảo re-render
    await html2pdf()
      .set({
        margin: 0.5,
        filename: "my-cv.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      })
      .from(cvPreviewRef.current)
      .save()
    setIsExportingPDF(false)
  }

  const handleShareCV = () => {
    // In a real app, this would open a share dialog
    toast({
      title: "Share CV",
      description: "Your CV sharing link has been copied to clipboard.",
    })
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8 dark:bg-gray-900 dark:text-gray-200">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold dark:text-white">Generate Your CV</h1>
          <p className="text-gray-600 dark:text-gray-400">Create a professional CV in minutes with our easy-to-use builder</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-100 dark:bg-gray-800">
            <TabsTrigger value="cv-template" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white"><FileText className="h-4 w-4" />CV Template</TabsTrigger>
            <TabsTrigger value="ai-resume-builder" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white"><Wand2 className="h-4 w-4" />AI Resume Builder</TabsTrigger>
            <TabsTrigger value="proposal" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white"><FileText className="h-4 w-4" />Proposal</TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white"><FileText className="h-4 w-4" />Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="cv-template" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <Card className="bg-white dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="dark:text-white">{sections[currentStep].title}</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">Step {currentStep + 1} of {sections.length}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {sections[currentStep].fields.map((field, fieldIndex) => (
                        <div key={field.id} className="space-y-2">
                          <Label htmlFor={field.id} className="dark:text-gray-200">{field.label}</Label>
                          <div className="flex items-center gap-2">
                            {field.type === "textarea" ? (
                              <Textarea id={field.id} placeholder={field.placeholder} value={field.value || ""} onChange={(e) => handleFieldChange(sections[currentStep].id, field.id, e.target.value)} rows={4} className="bg-white dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:placeholder-gray-400" />
                            ) : field.type === "file" ? (
                              <div className="flex items-center gap-2">
                                <Input id={field.id} type="file" accept="image/*" onChange={(e) => handleFieldChange(sections[currentStep].id, field.id, e.target.files?.[0] || "")} className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 dark:file:bg-teal-900 dark:file:text-teal-300 dark:hover:file:bg-teal-800" />
                                {avatarPreview && <img src={avatarPreview} alt="Avatar preview" className="w-12 h-12 rounded-full object-cover dark:border-2 dark:border-gray-600" />}
                              </div>
                            ) : (
                              <Input id={field.id} type={field.type} placeholder={field.value ? undefined : field.placeholder} value={field.value || ""} onChange={(e) => handleFieldChange(sections[currentStep].id, field.id, e.target.value)} className="bg-white dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:placeholder-gray-400" />
                            )}
                            {field.type !== 'file' && field.type !== 'date' && (
                              <Button
                                size="icon"
                                variant="outline"
                                onClick={() => handleGenerateFieldContent(sections[currentStep].id, field.id)}
                                disabled={isGeneratingField === field.id}
                                title="Generate with AI"
                              >
                                <Wand2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                      {sections[currentStep].id === "experience" && (
                        <div className="pt-4">
                          <Separator className="my-4 dark:bg-gray-600" />
                          <div className="flex justify-between">
                            <Button type="button" variant="outline" size="sm" onClick={addExperienceSection} className="flex items-center gap-1 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"><Plus className="h-4 w-4" /> Add Another Experience</Button>
                            {sections[currentStep].fields.length > 6 && (
                              <Button type="button" variant="outline" size="sm" onClick={() => removeExperienceSection(1)} className="flex items-center gap-1 text-red-500 dark:text-red-400 dark:border-gray-600 hover:text-red-600 dark:hover:text-red-300 dark:hover:bg-gray-700"><Trash2 className="h-4 w-4" /> Remove Last Experience</Button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button type="button" variant="outline" onClick={handlePrevious} disabled={currentStep === 0} className="flex items-center gap-1 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"><ChevronLeft className="h-4 w-4" /> Previous</Button>
                    {currentStep < sections.length - 1 ? (
                      <Button type="button" onClick={handleNext} className="flex items-center gap-1 bg-teal-600 hover:bg-teal-500 text-white">Next <ChevronRight className="h-4 w-4" /></Button>
                    ) : (
                      <Button type="button" onClick={handleGenerateCV} disabled={isGenerating} className="flex items-center gap-1 bg-teal-600 hover:bg-teal-500 text-white">{isGenerating ? "Generating..." : "Generate CV"}</Button>
                    )}
                  </CardFooter>
                </Card>
              </div>
              <div>
                <Card className="sticky top-8 bg-white dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="dark:text-white">CV Preview</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">See how your CV will look</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[600px] overflow-auto border rounded-md bg-white dark:bg-gray-900 dark:border-gray-600">
                    <div ref={cvPreviewRef}>
                      <CVPreview data={sections} generatedCV={generatedCV} avatarPreview={avatarPreview} isExportingPDF={isExportingPDF} />
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={handleShareCV} disabled={!generatedCV} className="flex items-center gap-1 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"><Share className="h-4 w-4" /> Share</Button>
                    <Button type="button" onClick={handleDownloadCV} className="flex items-center gap-1 bg-teal-600 hover:bg-teal-500 text-white"><Download className="h-4 w-4" /> Download PDF</Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ai-resume-builder" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <Card className="bg-white dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="dark:text-white">AI Resume Builder</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">Let AI generate your CV based on your description</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="ai-prompt" className="dark:text-gray-200">Describe your experience and skills</Label>
                        <Textarea id="ai-prompt" placeholder="I'm a software engineer with 5 years of experience in React and Node.js. I've worked at companies like Acme Inc. and Tech Solutions..." value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} rows={10} className="bg-white dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:placeholder-gray-400" />
                        <p className="text-xs text-gray-500 dark:text-gray-400">Include your work experience, education, skills, and any other relevant information. The more details you provide, the better the AI can generate your CV.</p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button type="button" onClick={handleGenerateWithAI} disabled={isGenerating || !aiPrompt} className="w-full flex items-center gap-1 bg-teal-600 hover:bg-teal-500 text-white"><Wand2 className="h-4 w-4" />{isGenerating ? "Generating..." : "Generate with AI"}</Button>
                  </CardFooter>
                </Card>
              </div>

              <div>
                <Card className="sticky top-8 bg-white dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="dark:text-white">CV Preview</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">See how your CV will look</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[600px] overflow-auto border rounded-md bg-white dark:bg-gray-900 dark:border-gray-600">
                    <div ref={cvPreviewRef}>
                      <CVPreview data={sections} generatedCV={generatedCV} avatarPreview={avatarPreview} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="proposal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Proposal Generator</CardTitle>
                <CardDescription>Create professional proposals for your clients</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">Proposal generator coming soon!</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Customize your CV generation preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">Settings panel coming soon!</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
