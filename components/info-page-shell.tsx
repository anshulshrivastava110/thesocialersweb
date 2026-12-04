import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Footer from "@/components/footer"

interface InfoPageShellProps {
  title: string
  intro: string
  children: ReactNode
}

// Shared layout for footer pages: simple header, title block, content and the site footer.
export default function InfoPageShell({ title, intro, children }: InfoPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 bg-clip-text text-transparent"
          >
            THE SOCIALERS
          </Link>
          <Link href="/" className="flex items-center text-gray-700 hover:text-blue-600 font-medium">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to home
          </Link>
        </div>
      </header>

      <section className="bg-gradient-to-br from-blue-50 via-green-50 to-orange-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">{title}</h1>
          <p className="text-lg text-gray-600 leading-relaxed">{intro}</p>
        </div>
      </section>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">{children}</main>

      <Footer />
    </div>
  )
}
