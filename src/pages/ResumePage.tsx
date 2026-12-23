import { PROFILE } from '../data/portfolio'

interface ResumePageProps {
  onNavigate: (to: string) => void
}

const RESUME_PDF_URL = '/Mohd_Kaif_Resume.pdf'

export function ResumePage({ onNavigate }: ResumePageProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 sm:px-6 pt-10 sm:pt-14 pb-16 flex-1 fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-ink">Resume</h1>
          <p className="text-muted text-sm mt-1">
            Prefer the highlights? They&apos;re on the{' '}
            <a
              href="/#experience"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/#experience')
              }}
              className="underline underline-offset-4 hover:text-ink transition-colors"
            >
              home page
            </a>
            .
          </p>
        </div>

        <a
          href={RESUME_PDF_URL}
          download="Mohd_Kaif_Resume.pdf"
          className="btn btn-primary btn-sm"
        >
          Download PDF
        </a>
      </div>

      <div className="card mt-6 overflow-hidden h-[80vh]">
        <object
          data={RESUME_PDF_URL}
          type="application/pdf"
          className="w-full h-full"
          aria-label={`${PROFILE.name}'s resume (PDF)`}
        >
          <div className="p-6 text-sm text-muted flex flex-col gap-3 items-start">
            <p>
              Your browser can&apos;t display the PDF inline here.{' '}
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline underline-offset-4 hover:text-accent transition-colors"
              >
                Open the resume
              </a>{' '}
              or download it below.
            </p>
            <a
              href={RESUME_PDF_URL}
              download="Mohd_Kaif_Resume.pdf"
              className="btn btn-primary btn-sm"
            >
              Download PDF
            </a>
          </div>
        </object>
      </div>
    </main>
  )
}
