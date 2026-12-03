'use client'

import PageShell from '@/components/ui/PageShell'

// Shown instead of a blank or broken page when content cannot be read.
export default function PageError({ unstable_retry }: { error: Error; unstable_retry: () => void }) {
  return (
    <PageShell title="" centered="max-w-xl">
      <div role="alert" className="py-24 text-center space-y-6">
        <p className="text-white/70">Unable to load content right now — please try again shortly.</p>
        <button onClick={() => unstable_retry()} className="btn-primary">Try again</button>
      </div>
    </PageShell>
  )
}
