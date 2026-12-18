export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={className} aria-label="STL SuperBox home">
      <span className="flex items-center gap-2.5">
        <span className="bg-brand grid size-9 place-items-center rounded-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="6" width="20" height="13" rx="2" />
            <path d="M8 2l4 4 4-4" />
          </svg>
        </span>
        <span className="font-heading text-xl font-bold tracking-tight">STL SuperBox</span>
      </span>
    </a>
  )
}
