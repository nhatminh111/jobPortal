"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AboutUsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black dark:bg-black dark:text-white">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-black">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">About Us</h1>
              <p className="max-w-[600px] text-gray-500 dark:text-gray-400 md:text-xl">
                We connect employers and job seekers efficiently and quickly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="rounded-full bg-gray-200 dark:bg-gray-700 p-3">
                <BriefcaseIcon className="h-6 w-6 text-gray-800 dark:text-white" />
              </div>
              <h3 className="text-lg font-semibold">Diverse Job Opportunities</h3>
              <p className="text-gray-500 dark:text-gray-400">
                We offer thousands of job opportunities from top companies.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="rounded-full bg-gray-200 dark:bg-gray-700 p-3">
                <UsersIcon className="h-6 w-6 text-gray-800 dark:text-white" />
              </div>
              <h3 className="text-lg font-semibold">Employer Connections</h3>
              <p className="text-gray-500 dark:text-gray-400">
                We help companies quickly find the right candidates.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="rounded-full bg-gray-200 dark:bg-gray-700 p-3">
                <RocketIcon className="h-6 w-6 text-gray-800 dark:text-white" />
              </div>
              <h3 className="text-lg font-semibold">Career Development</h3>
              <p className="text-gray-500 dark:text-gray-400">
                We provide tools and resources to help you grow and advance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-black">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-6">
            <h2 className="text-3xl font-bold text-center sm:text-4xl">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-b border-gray-200 dark:border-gray-700">
                <AccordionTrigger className="text-left">How do I create an account?</AccordionTrigger>
                <AccordionContent className="text-gray-500 dark:text-gray-400">
                  You can sign up using your email or social media accounts.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-b border-gray-200 dark:border-gray-700">
                <AccordionTrigger className="text-left">Is it free to post a job?</AccordionTrigger>
                <AccordionContent className="text-gray-500 dark:text-gray-400">
                  We offer both free and premium plans depending on your needs.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-b border-gray-200 dark:border-gray-700">
                <AccordionTrigger className="text-left">How can I find jobs faster?</AccordionTrigger>
                <AccordionContent className="text-gray-500 dark:text-gray-400">
                  Keep your profile updated and apply to roles that match your skills.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  )
}

function BriefcaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M3 7h18" />
      <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  )
}

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M17 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M7 21v-2a4 4 0 0 1 3-3.87" />
      <circle cx="12" cy="7" r="4" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      <path d="M8 3.13a4 4 0 0 0 0 7.75" />
    </svg>
  )
}

function RocketIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M5 13a10 10 0 0 1 6-9" />
      <path d="M15 11c4.5-1 6.5 1.5 4 6" />
      <path d="M9 21c-4.5-2.5-2-5.5 3-4" />
      <path d="M9 3l1 3-3 1 1-3z" />
      <path d="M15 9l1 3-3 1 1-3z" />
      <path d="M12 12h.01" />
    </svg>
  )
}