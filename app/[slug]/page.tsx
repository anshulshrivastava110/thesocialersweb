import type { Metadata } from "next"
import { notFound } from "next/navigation"
import InfoPageShell from "@/components/info-page-shell"
import { infoPages } from "@/lib/info-pages"

interface Params {
  params: { slug: string }
}

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: Params): Metadata {
  const page = infoPages[params.slug]
  if (!page) return {}
  return { title: `${page.title} | The Socialers`, description: page.intro }
}

export default function InfoPage({ params }: Params) {
  const page = infoPages[params.slug]
  if (!page) notFound()

  return (
    <InfoPageShell title={page.title} intro={page.intro}>
      {page.draftNotice && (
        <div className="mb-10 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-800">
          This policy is a draft and is being reviewed. For questions, please contact us.
        </div>
      )}

      <div className="space-y-10">
        {page.sections.map((section, i) => (
          <section key={i}>
            {section.heading && <h2 className="text-2xl font-semibold text-gray-900 mb-4">{section.heading}</h2>}

            {section.table && (
              <div className="overflow-x-auto rounded-xl border border-gray-200 mb-4">
                <table className="w-full text-left text-sm sm:text-base">
                  <thead className="bg-gray-50">
                    <tr>
                      {section.table.columns.map((col) => (
                        <th key={col} className="px-4 py-3 font-semibold text-gray-900">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, r) => (
                      <tr key={r} className="border-t border-gray-200">
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-3 text-gray-700">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.paragraphs?.map((p, j) => (
              <p key={j} className="text-gray-700 leading-relaxed mb-4">
                {p}
              </p>
            ))}

            {section.list && (
              <ul className="space-y-3">
                {section.list.map((item, j) => (
                  <li key={j} className="flex items-start text-gray-700">
                    <span className="mt-2 mr-3 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-r from-blue-600 to-green-600" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </InfoPageShell>
  )
}
