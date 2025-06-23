"use client"

import { Phone, Mail, Clock, MapPin } from "lucide-react"
import ContactForm from "@/components/contact/contact-form"
import CompanyLogos from "@/components/contact/company-logos"

export default function ContactUsPage() {
  return (
    <main className="bg-white dark:bg-gray-900 min-h-screen">
      
      {/* Top Info Bar */}
      <section className="bg-gray-100 dark:bg-gray-800 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 text-white">
              <Phone className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Call</h4>
            <p className="text-gray-600 dark:text-gray-300">+84 789013530</p>
          </div>
          <div>
            <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 text-white">
              <Mail className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Email</h4>
            <p className="text-gray-600 dark:text-gray-300">minhpnnde180487@fpt.edu.vn</p>
          </div>
          <div>
            <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 text-white">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Hours</h4>
            <p className="text-gray-600 dark:text-gray-300">Mon - Fri: 10AM - 10PM</p>
          </div>
          <div>
            <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 text-white">
              <MapPin className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Office</h4>
            <p className="text-gray-600 dark:text-gray-300">Khu đô thị FPT City, Ngũ Hành Sơn, Da Nang</p>
          </div>
        </div>
      </section>

      {/* Contact Form Full Width */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Get in Touch
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              We’ll respond to your message within 24 hours.
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-2xl overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.8560693164277!2d108.2583163748419!3d15.968891042116828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3142116949840599%3A0x365b35580f52e8d5!2sFPT%20University%20Danang!5e0!3m2!1sen!2s!4v1747933376121!5m2!1sen!2s"
              width="100%"
              height="360"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </main>
  )
}