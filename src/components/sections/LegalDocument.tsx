import type { LegalPage } from '@/lib/cms/types'

/**
 * Shared shell for the Terms and the Privacy Policy: one centred glass sheet,
 * max 1000px, numbered sections with bolded clause lead-ins.
 */
export function LegalDocument({ page }: { page: LegalPage }) {
  return (
    <div className="mt-[90px] px-8 py-6 font-ubuntu text-text">
      <div className="relative z-10 mx-auto max-w-[1000px] rounded-xl bg-card_bg p-8 shadow-[0px_0px_40px_rgba(0,0,0,0.15)] backdrop-blur-[10px]">
        <h1 className="mb-6 text-center text-3xl font-bold">{page.title}</h1>

        {page.intro ? <p className="mb-6">{page.intro}</p> : null}

        <div className="space-y-6">
          {page.sections.map((section) => (
            <section key={section.id}>
              <h2 className="mb-4 text-2xl font-semibold">{section.heading}</h2>

              {section.intro ? <p className="mb-2">{section.intro}</p> : null}

              {section.clauses.map((clause) => (
                <p key={clause.id} className="mb-2">
                  {clause.label ? <strong>{clause.label}</strong> : null}
                  {clause.label && clause.body ? ' ' : null}
                  {clause.body}
                </p>
              ))}

              {section.bullets?.length ? (
                <ul className="mt-2 ml-6 list-disc space-y-1">
                  {section.bullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              {section.outro ? <p className="mt-4">{section.outro}</p> : null}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
