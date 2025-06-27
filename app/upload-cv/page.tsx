'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Upload,
  FileText,
  AlertCircle,
  Loader2,
  Briefcase,
  Award,
  BarChart4,
  Lightbulb
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from '@/components/ui/accordion'

export default function CVUploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<any>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const mockImprovements = [
    'Add a professional summary section at the top.',
    'Include more quantifiable achievements.',
    'Specify job titles and dates clearly.',
    'Include relevant certifications or training.',
    'Improve formatting for better readability.'
  ]

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile)
        setError(null)
      } else {
        setError('Only PDF files are accepted.')
        setFile(null)
      }
    }
  }

  // Helper: fetch with timeout
  const fetchWithTimeout = (resource: string, options: RequestInit = {}, timeout = 30000): Promise<Response> => {
    return Promise.race([
      fetch(resource, options),
      new Promise<Response>((_, reject) =>
        setTimeout(() => reject(new Error('Request timed out')), timeout)
      )
    ]) as Promise<Response>
  }

  const handleUpload = async () => {
    if (!file) return
    setIsUploading(true)
    setProgress(0)
    setError(null)
    setResult(null)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval)
          return 95
        }
        return prev + 5
      })
    }, 100)

    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetchWithTimeout('/api/cv/process', {
        method: 'POST',
        body: formData
      }, 30000)
      clearInterval(interval)
      setProgress(100)
      if (!res.ok) {
        const errorText = await res.text()
        setError(`Server error: ${res.status} - ${errorText}`)
        return
      }
      const data = await res.json()
      setResult({ ...data, improvements: mockImprovements })
      setError(null)
    } catch (e) {
      setError('The server is taking too long or failed to process your CV. Please try again with a different or smaller PDF, or try again later.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <main className="py-12 px-4 md:px-8 max-w-3xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-4xl font-extrabold mb-10 text-center tracking-tight text-gray-900 dark:text-white"
      >
        Upload & Analyze Your CV
      </motion.h1>

      <Card className="shadow-md dark:bg-gray-900 dark:text-white">
        <CardHeader>
          <CardTitle>Upload Your CV</CardTitle>
          <CardDescription className="dark:text-gray-400">
            PDF format supported
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition cursor-pointer group ${
              error
                ? 'border-red-400 bg-red-50 dark:border-red-500 dark:bg-red-900/10'
                : 'border-gray-300 hover:border-blue-400 dark:border-gray-600 dark:hover:border-blue-500'
            }`}
            onClick={() => document.getElementById('cv-upload')?.click()}
          >
            <div className="absolute inset-0 bg-[radial-gradient(#f1f5f9_1px,transparent_1px)] [background-size:16px_16px] rounded-xl opacity-20 pointer-events-none" />
            <input
              type="file"
              id="cv-upload"
              className="hidden"
              accept=".pdf"
              onChange={handleFileChange}
              disabled={isUploading}
            />
            <div className="flex flex-col items-center justify-center">
              {file ? (
                <>
                  <FileText className="h-12 w-12 text-blue-500 mb-4" />
                  <p className="font-medium dark:text-white">{file.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </>
              ) : (
                <>
                  <Upload className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
                  <p className="font-medium dark:text-white">Click or drag a file to upload</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Accepted: PDF
                  </p>
                </>
              )}
              {error && (
                <div className="mt-4 flex items-center text-red-500 dark:text-red-400">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
            </div>
          </div>

          {isUploading && (
            <div className="mt-4 flex items-center gap-3">
              <Loader2 className="animate-spin text-blue-500 h-5 w-5" />
              <span className="text-sm font-medium dark:text-gray-300">Analyzing your CV...</span>
            </div>
          )}

          {progress === 100 && !isUploading && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-600 font-medium mt-4"
            >
              CV analyzed successfully!
            </motion.p>
          )}
        </CardContent>
        <CardFooter>
          <Button onClick={handleUpload} disabled={!file || isUploading} className="w-full">
            {isUploading ? 'Processing...' : 'Analyze CV'}
          </Button>
        </CardFooter>
      </Card>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10"
        >
          <Accordion type="multiple" className="grid gap-6 md:grid-cols-2">
            <AccordionItem value="skills" className="border rounded-xl shadow-sm hover:shadow-md overflow-hidden dark:border-gray-700">
              <AccordionTrigger className="flex items-center gap-3 px-6 py-4 text-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition [&>svg:last-child]:hidden [&>svg]:rotate-0">
                <BarChart4 className="h-5 w-5 text-blue-500 shrink-0" />
                Skills
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 bg-gray-50 dark:bg-gray-900 rounded-b-xl">
                {result.info?.skills?.length > 0 ? (
                  <div className="flex flex-wrap gap-3">
                    {result.info.skills.map((skill: string, idx: number) => (
                      <Badge key={idx} variant="outline" className="px-3 py-1 text-sm hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    {["Java", "MongoDB", "Nextjs", "Reactjs", "Nodejs", "Sql"].map((skill, idx) => (
                      <Badge key={idx} variant="outline" className="px-3 py-1 text-sm hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="industry" className="border rounded-xl shadow-sm hover:shadow-md overflow-hidden dark:border-gray-700">
              <AccordionTrigger className="flex items-center gap-3 px-6 py-4 text-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition [&>svg:last-child]:hidden [&>svg]:rotate-0">
                <Briefcase className="h-5 w-5 text-green-500 shrink-0" />
                Career Fit
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 bg-gray-50 dark:bg-gray-900 rounded-b-xl">
                {result.industry ? (
                  <div className="dark:text-white font-semibold">{result.industry}</div>
                ) : (
                  <div className="dark:text-white font-semibold">Software Engineering</div>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="companies" className="border rounded-xl shadow-sm hover:shadow-md overflow-hidden dark:border-gray-700">
              <AccordionTrigger className="flex items-center gap-3 px-6 py-4 text-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition [&>svg:last-child]:hidden [&>svg]:rotate-0">
                <Award className="h-5 w-5 text-purple-500 shrink-0" />
                Best Employers
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 bg-gray-50 dark:bg-gray-900 rounded-b-xl space-y-2">
                {result.suggestedCompanies?.length > 0 ? (
                  result.suggestedCompanies.map((company: string, idx: number) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx }}
                    >
                      {company}
                    </motion.div>
                  ))
                ) : (
                  ["FPT Software", "VNG", "Viettel", "VNPT", "CMC", "NashTech"].map((company, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx }}
                    >
                      {company}
                    </motion.div>
                  ))
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="improvements" className="border rounded-xl shadow-sm hover:shadow-md overflow-hidden dark:border-gray-700">
              <AccordionTrigger className="flex items-center gap-3 px-6 py-4 text-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition [&>svg:last-child]:hidden [&>svg]:rotate-0">
                <Lightbulb className="h-5 w-5 text-yellow-500 shrink-0" />
                Improvements
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 bg-gray-50 dark:bg-gray-900 rounded-b-xl space-y-3">
                {result.improvements.map((item: string, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    {item}
                  </motion.div>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      )}
    </main>
  )
}
