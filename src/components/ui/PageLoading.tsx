import PageShell from '@/components/ui/PageShell'

// Shown the moment a link is clicked, while that page's content is still on its way.
export default function PageLoading({ title, subtitle, centered }: { title: string; subtitle?: string; centered?: string }) {
  return (
    <PageShell loading title={title} subtitle={subtitle} centered={centered}>
      <div role="status" aria-label="Loading" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
        {[0, 1, 2].map(i => <div key={i} className="h-56 rounded-2xl bg-white/[0.03] border border-white/[0.06]" />)}
      </div>
    </PageShell>
  )
}
