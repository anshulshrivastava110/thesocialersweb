import type { Metadata } from "next"
import { Mail, MapPin, Phone } from "lucide-react"
import InfoPageShell from "@/components/info-page-shell"
import ContactForm from "@/components/contact-form"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Contact | The Socialers",
  description: "Get in touch with The Socialers team.",
}

export default function ContactPage() {
  return (
    <InfoPageShell
      title="Contact"
      intro="Tell us about your business and what's holding back your growth. We'll get back to you soon."
    >
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2 space-y-5">
          <a href={`mailto:${siteConfig.email}`} className="flex items-center text-gray-700 hover:text-blue-600">
            <Mail className="h-5 w-5 mr-3" />
            {siteConfig.email}
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex items-center text-gray-700 hover:text-blue-600"
          >
            <Phone className="h-5 w-5 mr-3" />
            {siteConfig.phone}
          </a>
          <div className="flex items-center text-gray-700">
            <MapPin className="h-5 w-5 mr-3" />
            {siteConfig.location}
          </div>
        </div>

        <div className="md:col-span-3">
          <ContactForm />
        </div>
      </div>
    </InfoPageShell>
  )
}
