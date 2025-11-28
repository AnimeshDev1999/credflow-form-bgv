import { formatTimestamp } from "@/lib/utils";
import { SubmissionRecord } from "@/types/submissions";

type ResponseTableProps = {
  submissions: SubmissionRecord[];
};

export function ResponseTable({ submissions }: ResponseTableProps) {
  if (submissions.length === 0) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-center text-slate-500 shadow-sm">
        No form submissions yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {submissions.map((submission) => (
        <article
          key={submission.id}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-base font-semibold text-slate-900">
                {submission.name}
              </p>
              <p className="text-sm text-slate-500">{submission.email}</p>
              {submission.phone && (
                <p className="text-sm text-slate-500">{submission.phone}</p>
              )}
            </div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {formatTimestamp(submission.created_at)}
            </p>
          </header>

          <section className="mt-4 space-y-2">
            <p className="text-sm font-semibold text-slate-800">Answers</p>
            <pre className="overflow-auto rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
              {JSON.stringify(submission.answers ?? {}, null, 2)}
            </pre>
          </section>

          <section className="mt-4 space-y-2">
            <p className="text-sm font-semibold text-slate-800">Files</p>
            {submission.file_urls && submission.file_urls.length > 0 ? (
              <ul className="space-y-1 text-sm text-blue-600">
                {submission.file_urls.map((url) => (
                  <li key={url}>
                    <a
                      href={url}
                      className="underline decoration-dotted"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">No files uploaded.</p>
            )}
          </section>
        </article>
      ))}
    </div>
  );
}

