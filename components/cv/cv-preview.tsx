"use client"

import { formatDate } from "@/utils"

interface FormSection {
  id: string
  title: string
  fields: FormField[]
}

interface FormField {
  id: string
  label: string
  type: string
  placeholder: string
  value: string
}

interface CVPreviewProps {
  data: FormSection[]
  generatedCV: any
  avatarPreview?: string
}

export default function CVPreview({ data, generatedCV, avatarPreview }: CVPreviewProps) {
  const personalSection = data.find((section) => section.id === "personal")
  const experienceSection = data.find((section) => section.id === "experience")
  const educationSection = data.find((section) => section.id === "education")
  const skillsSection = data.find((section) => section.id === "skills")

  const getFieldValue = (section: FormSection | undefined, fieldId: string) => {
    const field = section?.fields.find((f) => f.id === fieldId)
    return field?.value || ""
  }

  const name = getFieldValue(personalSection, "name")
  const email = getFieldValue(personalSection, "email")
  const phone = getFieldValue(personalSection, "phone")
  const location = getFieldValue(personalSection, "location")
  const summary = getFieldValue(personalSection, "summary")
  const skills = getFieldValue(skillsSection, "skills-list")
    .split(",")
    .map((skill: string) => skill.trim())
    .filter((skill: string) => skill)

  const experiences: {
    jobTitle: string
    company: string
    location: string
    startDate: string
    endDate: string
    description: string
  }[] = []
  if (experienceSection) {
    const fieldCount = experienceSection.fields.length
    const jobCount = fieldCount / 6
    for (let i = 0; i < jobCount; i++) {
      const jobTitle = getFieldValue(experienceSection, `job-title-${i + 1}`)
      if (jobTitle) {
        experiences.push({
          jobTitle,
          company: getFieldValue(experienceSection, `company-${i + 1}`),
          location: getFieldValue(experienceSection, `location-${i + 1}`),
          startDate: getFieldValue(experienceSection, `start-date-${i + 1}`),
          endDate: getFieldValue(experienceSection, `end-date-${i + 1}`),
          description: getFieldValue(experienceSection, `description-${i + 1}`),
        })
      }
    }
  }

  const education = {
    degree: getFieldValue(educationSection, "degree"),
    institution: getFieldValue(educationSection, "institution"),
    location: getFieldValue(educationSection, "location-edu"),
    startDate: getFieldValue(educationSection, "start-date-edu"),
    endDate: getFieldValue(educationSection, "end-date-edu"),
  }

  if (!name && !generatedCV) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
        <p className="text-center text-sm">Fill in the form to see your CV preview</p>
      </div>
    )
  }

  return (
    <div className="p-4 bg-white dark:bg-gray-900 shadow-sm max-w-4xl mx-auto h-[600px] overflow-y-auto">
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1 bg-teal-50 dark:bg-teal-900 space-y-6 rounded-lg min-w-0 max-w-full">
          <div className="flex flex-col items-center text-center">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover mb-3 dark:border-2 dark:border-gray-600"
              />
            ) : (
              <div className="w-20 h-20 bg-teal-200 dark:bg-teal-700 rounded-full flex items-center justify-center text-teal-800 dark:text-teal-200 text-xl font-bold mb-3">
                {name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>
            )}
            <h1 className="text-base font-bold text-gray-900 dark:text-white">{name}</h1>
            <p className="text-gray-600 dark:text-gray-400 text-xs">{location}</p>
          </div>

          <div className="space-y-3 pt-2">
            <h2 className="text-center text-sm font-semibold text-teal-800 dark:text-teal-400 uppercase tracking-wider">
              Contact
            </h2>
            {email && (
              <p className="text-center text-gray-700 dark:text-gray-300 text-xs whitespace-nowrap">
                {email}
              </p>
            )}
            {phone && (
              <p className="text-center text-gray-700 dark:text-gray-300 text-xs whitespace-nowrap">
                {phone}
              </p>
            )}
          </div>

          {skills.length > 0 && (
            <div className="space-y-2 pt-4">
              <h2 className="text-xs font-semibold text-teal-800 dark:text-teal-400 uppercase tracking-wider">
                Skills
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="bg-teal-100 dark:bg-teal-800 text-teal-800 dark:text-teal-200 px-2 py-1 rounded-full text-xs text-center whitespace-nowrap"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="col-span-2 p-4 space-y-6">
          {summary && (
            <div className="space-y-2">
              <h2 className="text-base font-semibold text-teal-800 dark:text-teal-400 border-b border-teal-200 dark:border-teal-700 pb-1">
                About Me
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-sm break-words">
                {summary}
              </p>
            </div>
          )}

          {experiences.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-teal-800 dark:text-teal-400 border-b border-teal-200 dark:border-teal-700 pb-1">
                Experience
              </h2>
              {experiences.map((exp, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-gray-900 dark:text-white text-sm truncate max-w-[65%]">
                      {exp.jobTitle}
                    </h3>
                    <div className="bg-teal-100 dark:bg-teal-800 text-teal-800 dark:text-teal-200 px-2 py-0.5 rounded-full text-xs">
                      {exp.startDate && formatDate(exp.startDate)} -{" "}
                      {exp.endDate ? formatDate(exp.endDate) : "Present"}
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 font-medium text-sm truncate">
                    {exp.company}, {exp.location}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm break-words">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {education.degree && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-teal-800 dark:text-teal-400 border-b border-teal-200 dark:border-teal-700 pb-1">
                Education
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="font-medium text-gray-900 dark:text-white text-sm truncate max-w-[65%]">
                    {education.degree}
                  </h3>
                  <div className="bg-teal-100 dark:bg-teal-800 text-teal-800 dark:text-teal-200 px-2 py-0.5 rounded-full text-xs">
                    {education.startDate && formatDate(education.startDate)} -{" "}
                    {education.endDate ? formatDate(education.endDate) : "Present"}
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-medium text-sm truncate">
                  {education.institution}, {education.location}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
