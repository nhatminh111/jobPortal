"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/components/ui/use-toast"
import { userService } from "@/services"
import { validateProfile } from "@/utils/validators"
import { Plus, Trash2, Upload, Save, User, MapPin, Mail, Phone, Briefcase, GraduationCap, Award, FileText } from "lucide-react"
import { DEFAULT_AVATAR } from "@/constants"
import { useAuth } from "@/hooks/use-auth"
import { IUserProfile, IUser } from "@/types/interfaces/user"

export default function MyProfilePage() {
  const router = useRouter()
  const { toast } = useToast()
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("personal")
  const [isUploading, setIsUploading] = useState(false)

  const [profile, setProfile] = useState<IUserProfile>({
    id: user?.id || "",
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    title: "",
    location: "",
    profilePicture: DEFAULT_AVATAR,
    socialLinks: {
      linkedin: "",
      github: "",
      twitter: "",
      portfolio: "",
    },
    skills: [],
    experience: [],
    education: [],
    isPublic: true,
    bio: "",
    contactEmail: user?.email || "",
    resumeUrl: "",
  })

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setIsLoading(true)
        // In a real app, you would get the user ID from the session
        const userId = user?.id
        if (!userId) {
          throw new Error("User ID is missing")
        }
        const userProfile = await userService.getUserProfile(userId)

        if (userProfile) {
          // Map API data to match IUserProfile interface
          const apiProfile = userProfile as any // API response may have different structure
          const mappedProfile: IUserProfile = {
            id: apiProfile._id || apiProfile.id || userId,
            name: apiProfile.name || user?.name || "",
            email: apiProfile.email || user?.email || "",
            phone: apiProfile.phone || "",
            title: apiProfile.title || "",
            location: apiProfile.location || "",
            profilePicture: apiProfile.profilePicture || DEFAULT_AVATAR,
            socialLinks: {
              linkedin: apiProfile.socialLinks?.linkedin || "",
              github: apiProfile.socialLinks?.github || "",
              twitter: apiProfile.socialLinks?.twitter || "",
              portfolio: apiProfile.socialLinks?.portfolio || "",
            },
            skills: apiProfile.skills || [],
            experience: apiProfile.experience || [],
            education: apiProfile.education || [],
            isPublic: apiProfile.isPublic !== undefined ? apiProfile.isPublic : true,
            bio: apiProfile.bio || "",
            contactEmail: apiProfile.contactEmail || user?.email || "",
            resumeUrl: apiProfile.resumeUrl || "",
          }
          setProfile(mappedProfile)
        }
      } catch (error) {
        console.error("Error fetching profile:", error)
        toast({
          title: "Error",
          description: "Failed to load profile data. Please try again.",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchProfile()
  }, [toast, user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSocialLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }))
  }

  const handleSkillChange = (index: number, value: string) => {
    setProfile((prev) => {
      const newSkills = [...(prev.skills || [])]
      newSkills[index] = value
      return { ...prev, skills: newSkills }
    })
  }

  const addSkill = () => {
    setProfile((prev) => ({
      ...prev,
      skills: [...(prev.skills || []), ""],
    }))
  }

  const removeSkill = (index: number) => {
    setProfile((prev) => {
      const newSkills = [...prev.skills]
      newSkills.splice(index, 1)
      return { ...prev, skills: newSkills }
    })
  }

  const handleExperienceChange = (index: number, field: string, value: string) => {
    setProfile((prev) => {
      const newExperience = [...prev.experience]
      newExperience[index] = { ...newExperience[index], [field]: value }
      return { ...prev, experience: newExperience }
    })
  }

  const addExperience = () => {
    setProfile((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          title: "",
          company: "",
          location: "",
          startDate: new Date(),
          endDate: new Date(),
          description: "",
        },
      ],
    }))
  }

  const removeExperience = (index: number) => {
    setProfile((prev) => {
      const newExperience = [...prev.experience]
      newExperience.splice(index, 1)
      return { ...prev, experience: newExperience }
    })
  }

  const handleEducationChange = (index: number, field: string, value: string) => {
    setProfile((prev) => {
      const newEducation = [...prev.education]
      newEducation[index] = { ...newEducation[index], [field]: value }
      return { ...prev, education: newEducation }
    })
  }

  const addEducation = () => {
    setProfile((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          degree: "",
          institution: "",
          location: "",
          startDate: new Date(),
          endDate: new Date(),
        },
      ],
    }))
  }

  const removeEducation = (index: number) => {
    setProfile((prev) => {
      const newEducation = [...prev.education]
      newEducation.splice(index, 1)
      return { ...prev, education: newEducation }
    })
  }

  const handleProfilePictureUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid File Type",
          description: "Please select an image file (JPEG, PNG, WebP).",
          variant: "destructive",
        })
        return
      }
      // Validate file size (2MB max)
      if (file.size > 2 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Profile picture must be under 2MB.",
          variant: "destructive",
        })
        return
      }
      setIsUploading(true)
      try {
        const formData = new FormData()
        formData.append("file", file)
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })
        if (!res.ok) {
          const errorData = await res.json()
          throw new Error(errorData.error || "Upload failed")
        }
        const data = await res.json()
        // 1. Hiện preview ngay lập tức
        setProfile((prev) => ({
          ...prev,
          profilePicture: data.url,
        }))
        // 2. Update backend
        const userId = user?.id || ""
        await userService.updateUserProfile(userId, {
          profilePicture: data.url,
        })
        toast({
          title: "Success",
          description: "Profile picture uploaded and saved!",
        })
      } catch (error) {
        toast({
          title: "Upload Failed",
          description: "Failed to upload profile picture. Please try again.",
          variant: "destructive",
        })
      } finally {
        setIsUploading(false)
      }
    }
  }

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!allowedTypes.includes(file.type)) {
        toast({
          title: "Invalid File Type",
          description: "Please select a PDF, DOC, or DOCX file.",
          variant: "destructive",
        })
        return
      }

      // Validate file size (5MB max for documents)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Resume must be under 5MB.",
          variant: "destructive",
        })
        return
      }

      setIsUploading(true)
      try {
        const formData = new FormData()
        formData.append("file", file)
        
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })
        
        if (!res.ok) {
          const errorData = await res.json()
          throw new Error(errorData.error || "Upload failed")
        }
        
        const data = await res.json()
        setProfile((prev) => ({
          ...prev,
          resumeUrl: data.url,
        }))
        
        toast({
          title: "Success",
          description: "Resume uploaded successfully.",
        })
      } catch (error) {
        console.error("Upload error:", error)
        toast({
          title: "Upload Failed",
          description: error instanceof Error ? error.message : "Failed to upload resume. Please try again.",
          variant: "destructive",
        })
      } finally {
        setIsUploading(false)
      }
    }
  }

  const handleRemoveResume = () => {
    setProfile((prev) => ({
      ...prev,
      resumeUrl: "",
    }))
    toast({
      title: "Resume Removed",
      description: "Resume has been removed from your profile.",
    })
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault()
    }
    
    // Convert date fields to Date object, đảm bảo startDate luôn là Date hợp lệ, endDate chỉ truyền nếu có
    const profileToSend = {
      ...profile,
      experience: (profile.experience || []).map((exp) => {
        const mapped: any = {
          ...exp,
          startDate: exp.startDate ? (typeof exp.startDate === 'string' ? new Date(exp.startDate) : exp.startDate) : new Date(0),
        }
        if (exp.endDate) {
          mapped.endDate = typeof exp.endDate === 'string' ? new Date(exp.endDate) : exp.endDate
        }
        return mapped
      }),
      education: (profile.education || []).map((edu) => {
        const mapped: any = {
          ...edu,
          startDate: edu.startDate ? (typeof edu.startDate === 'string' ? new Date(edu.startDate) : edu.startDate) : new Date(0),
        }
        if (edu.endDate) {
          mapped.endDate = typeof edu.endDate === 'string' ? new Date(edu.endDate) : edu.endDate
        }
        return mapped
      }),
    }

    console.log("handleSubmit called")
    console.log("Current profile data:", profileToSend)
    setIsLoading(true)

    try {
      // Validate profile data
      const { data, errors } = validateProfile(profileToSend)

      if (errors) {
        console.log("Validation errors:", errors)
        toast({
          title: "Validation Error",
          description: errors[0]?.message || "Please check your information and try again.",
          variant: "destructive",
        })
        setIsLoading(false)
        return
      }

      // In a real app, you would get the user ID from the session
      const userId = user?.id || ""
      console.log("User ID:", userId)
      
      // Prepare data for API (remove id field as it's not needed for update)
      const { id, ...profileDataForUpdate } = profileToSend
      console.log("Data to update:", profileDataForUpdate)
      
      const result = await userService.updateUserProfile(userId, profileDataForUpdate)
      console.log("Update result:", result)

      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully.",
      })
    } catch (error) {
      console.error("Update error:", error)
      toast({
        title: "Update Failed",
        description: "There was an error updating your profile. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  console.log("Profile data > ", profile)
  console.log("User object > ", user)
  
  return (
    <form onSubmit={handleSubmit}>
      <div className="container mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">My Profile</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center">
                  <div className="relative mb-4">
                    <Image
                      src={profile.profilePicture || DEFAULT_AVATAR}
                      alt={profile.name}
                      width={100}
                      height={100}
                      className="rounded-full object-cover"
                    />
                    <label
                      htmlFor="profile-picture"
                      className="absolute bottom-0 right-0 bg-teal-500 text-white p-1 rounded-full cursor-pointer hover:bg-teal-600 transition-colors"
                    >
                      {isUploading ? (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      <input
                        type="file"
                        id="profile-picture"
                        className="hidden"
                        accept="image/*"
                        onChange={handleProfilePictureUpload}
                        disabled={isUploading}
                      />
                    </label>
                  </div>
                  <h2 className="text-xl font-semibold">{profile.name || "Your Name"}</h2>
                  <p className="text-gray-500">{profile.title || "Your Title"}</p>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span>{profile.location || "Your Location"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span>{profile.email || "your.email@example.com"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span>{profile.phone || "Your Phone Number"}</span>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4">
                  <h3 className="font-medium">Resume</h3>
                  {profile.resumeUrl ? (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm truncate">
                            {profile.resumeUrl.split('/').pop() || 'Resume'}
                          </span>
                          <a
                            href={profile.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-500 hover:text-teal-700 text-sm"
                          >
                            View
                          </a>
                        </div>
                        <Button variant="ghost" size="sm" onClick={handleRemoveResume}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                      {/* Preview */}
                      {/\.(jpg|jpeg|png|webp)$/i.test(profile.resumeUrl) ? (
                        <img
                          src={profile.resumeUrl}
                          alt="Resume Preview"
                          className="max-h-40 rounded border"
                        />
                      ) : (
                        <div className="flex items-center gap-2 mt-2">
                          <FileText className="h-8 w-8 text-gray-400" />
                          <span className="text-gray-500 text-sm">No preview for this file type</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <label htmlFor="resume-upload" className="flex items-center gap-2 text-teal-500 cursor-pointer hover:text-teal-700 transition-colors">
                      <Upload className="h-4 w-4" />
                      <span>Upload Resume</span>
                      <input
                        type="file"
                        id="resume-upload"
                        className="hidden"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
                        onChange={handleResumeUpload}
                        disabled={isUploading}
                      />
                    </label>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>Edit Profile</CardTitle>
                <CardDescription>Update your personal information and career details</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid grid-cols-4 mb-8">
                    <TabsTrigger value="personal" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Personal
                    </TabsTrigger>
                    <TabsTrigger value="experience" className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      Experience
                    </TabsTrigger>
                    <TabsTrigger value="education" className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      Education
                    </TabsTrigger>
                    <TabsTrigger value="skills" className="flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      Skills
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="personal" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          name="name"
                          value={profile.name || ""}
                          onChange={handleChange}
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="title">Professional Title</Label>
                        <Input
                          id="title"
                          name="title"
                          value={profile.title || ""}
                          onChange={handleChange}
                          placeholder="Software Engineer"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contactEmail">Email</Label>
                        <Input
                          id="contactEmail"
                          name="contactEmail"
                          value={profile.contactEmail || ""}
                          onChange={handleChange}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={profile.phone || ""}
                          onChange={handleChange}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          name="location"
                          value={profile.location || ""}
                          onChange={handleChange}
                          placeholder="New York, USA"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Professional Bio</Label>
                      <Textarea
                        id="bio"
                        name="bio"
                        value={profile.bio || ""}
                        onChange={handleChange}
                        placeholder="Write a short bio about yourself..."
                        rows={5}
                      />
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h3 className="font-medium">Social Links</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="linkedin">LinkedIn</Label>
                          <Input
                            id="linkedin"
                            name="linkedin"
                            value={profile.socialLinks?.linkedin || ""}
                            onChange={handleSocialLinkChange}
                            placeholder="https://linkedin.com/in/username"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="github">GitHub</Label>
                          <Input
                            id="github"
                            name="github"
                            value={profile.socialLinks?.github || ""}
                            onChange={handleSocialLinkChange}
                            placeholder="https://github.com/username"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="twitter">Twitter</Label>
                          <Input
                            id="twitter"
                            name="twitter"
                            value={profile.socialLinks?.twitter || ""}
                            onChange={handleSocialLinkChange}
                            placeholder="https://twitter.com/username"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="portfolio">Portfolio</Label>
                          <Input
                            id="portfolio"
                            name="portfolio"
                            value={profile.socialLinks?.portfolio || ""}
                            onChange={handleSocialLinkChange}
                            placeholder="https://yourportfolio.com"
                          />
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="experience" className="space-y-6">
                    {profile.experience?.map((exp, index) => (
                      <Card key={index}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between">
                            <CardTitle className="text-lg">Work Experience {index + 1}</CardTitle>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeExperience(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor={`exp-title-${index}`}>Job Title</Label>
                              <Input
                                id={`exp-title-${index}`}
                                value={exp.title || ""}
                                onChange={(e) => handleExperienceChange(index, "title", e.target.value)}
                                placeholder="Software Engineer"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor={`exp-company-${index}`}>Company</Label>
                              <Input
                                id={`exp-company-${index}`}
                                value={exp.company || ""}
                                onChange={(e) => handleExperienceChange(index, "company", e.target.value)}
                                placeholder="Acme Inc."
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor={`exp-location-${index}`}>Location</Label>
                              <Input
                                id={`exp-location-${index}`}
                                value={exp.location || ""}
                                onChange={(e) => handleExperienceChange(index, "location", e.target.value)}
                                placeholder="New York, USA"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor={`exp-start-${index}`}>Start Date</Label>
                                <Input
                                  id={`exp-start-${index}`}
                                  type="month"
                                  value={typeof exp.startDate === 'string' ? exp.startDate : exp.startDate instanceof Date ? exp.startDate.toISOString().slice(0, 7) : ''}
                                  onChange={(e) => handleExperienceChange(index, "startDate", e.target.value)}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor={`exp-end-${index}`}>End Date</Label>
                                <Input
                                  id={`exp-end-${index}`}
                                  type="month"
                                  value={typeof exp.endDate === 'string' ? exp.endDate : exp.endDate instanceof Date ? exp.endDate.toISOString().slice(0, 7) : ''}
                                  onChange={(e) => handleExperienceChange(index, "endDate", e.target.value)}
                                  placeholder="Present"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor={`exp-description-${index}`}>Description</Label>
                            <Textarea
                              id={`exp-description-${index}`}
                              value={exp.description || ""}
                              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleExperienceChange(index, "description", e.target.value)}
                              placeholder="Describe your responsibilities and achievements..."
                              rows={3}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                    <Button
                      variant="outline"
                      onClick={addExperience}
                      className="w-full flex items-center justify-center gap-2"
                    >
                      <Plus className="h-4 w-4" /> Add Work Experience
                    </Button>
                  </TabsContent>

                  <TabsContent value="education" className="space-y-6">
                    {profile.education.map((edu, index) => (
                      <Card key={index}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between">
                            <CardTitle className="text-lg">Education {index + 1}</CardTitle>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeEducation(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor={`edu-degree-${index}`}>Degree</Label>
                              <Input
                                id={`edu-degree-${index}`}
                                value={edu.degree || ""}
                                onChange={(e) => handleEducationChange(index, "degree", e.target.value)}
                                placeholder="Bachelor of Science in Computer Science"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor={`edu-institution-${index}`}>Institution</Label>
                              <Input
                                id={`edu-institution-${index}`}
                                value={edu.institution || ""}
                                onChange={(e) => handleEducationChange(index, "institution", e.target.value)}
                                placeholder="University of Technology"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor={`edu-location-${index}`}>Location</Label>
                              <Input
                                id={`edu-location-${index}`}
                                value={edu.location || ""}
                                onChange={(e) => handleEducationChange(index, "location", e.target.value)}
                                placeholder="Boston, MA"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor={`edu-start-${index}`}>Start Date</Label>
                                <Input
                                  id={`edu-start-${index}`}
                                  type="month"
                                  value={typeof edu.startDate === 'string' ? edu.startDate : edu.startDate instanceof Date ? edu.startDate.toISOString().slice(0, 7) : ''}
                                  onChange={(e) => handleEducationChange(index, "startDate", e.target.value)}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor={`edu-end-${index}`}>End Date</Label>
                                <Input
                                  id={`edu-end-${index}`}
                                  type="month"
                                  value={typeof edu.endDate === 'string' ? edu.endDate : edu.endDate instanceof Date ? edu.endDate.toISOString().slice(0, 7) : ''}
                                  onChange={(e) => handleEducationChange(index, "endDate", e.target.value)}
                                />
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                    <Button
                      variant="outline"
                      onClick={addEducation}
                      className="w-full flex items-center justify-center gap-2"
                    >
                      <Plus className="h-4 w-4" /> Add Education
                    </Button>
                  </TabsContent>

                  <TabsContent value="skills" className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-medium">Skills</h3>
                      <p className="text-sm text-gray-500">
                        Add skills that showcase your expertise. These will be visible to recruiters.
                      </p>

                      {profile.skills?.map((skill, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input
                            value={skill || ""}
                            onChange={(e) => handleSkillChange(index, e.target.value)}
                            placeholder="e.g. JavaScript, Project Management, etc."
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeSkill(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}

                      <Button variant="outline" onClick={addSkill} className="flex items-center gap-2">
                        <Plus className="h-4 w-4" /> Add Skill
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button type="submit" disabled={isLoading} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  {isLoading ? "Saving..." : "Save Profile"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </form>
  )
}
