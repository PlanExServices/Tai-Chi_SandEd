import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-hairline bg-surface-2/60 border-t">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-ink text-lg">
              Tai Chi <span className="text-primary italic">in the Sand</span>
            </p>
            <p className="text-ink-muted mt-2 text-sm leading-relaxed">
              A free, calm place to learn beginner Tai Chi. No account, no tracking, no rush — just slow moves
              and slow breaths by the water.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            <div className="flex flex-col gap-2">
              <Link href="/learn" className="text-ink-muted hover:text-ink min-h-8 py-1">
                Practice
              </Link>
              <Link href="/breathe" className="text-ink-muted hover:text-ink min-h-8 py-1">
                Breathe
              </Link>
              <Link href="/about" className="text-ink-muted hover:text-ink min-h-8 py-1">
                About
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/privacy" className="text-ink-muted hover:text-ink min-h-8 py-1">
                Privacy
              </Link>
              <Link href="/terms" className="text-ink-muted hover:text-ink min-h-8 py-1">
                Terms
              </Link>
            </div>
          </nav>
        </div>
        <p className="border-hairline text-ink-muted mt-8 border-t pt-5 text-xs leading-relaxed">
          Relaxation practice only — not a substitute for instruction from a certified Tai Chi teacher, and
          not medical advice. Move at your own pace; stop if anything hurts. Built with sand, wind, and slow
          breaths. © {new Date().getFullYear()} Tai Chi in the Sand.
        </p>
      </div>
    </footer>
  );
}
