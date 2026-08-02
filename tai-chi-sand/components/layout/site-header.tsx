'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/layout/theme-toggle';

const NAV = [
  { href: '/learn', label: 'Practice' },
  { href: '/breathe', label: 'Breathe' },
  { href: '/about', label: 'About' },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="border-hairline bg-bg/85 sticky top-0 z-40 border-b backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-3 sm:px-6"
      >
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-2 rounded-full pr-2 sm:gap-2.5"
          aria-label="Tai Chi in the Sand — home"
        >
          <span
            className="bg-primary/15 relative flex h-9 w-9 items-center justify-center rounded-full"
            aria-hidden="true"
          >
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="21" r="7" fill="var(--fig-accent)" opacity="0.35" />
              <circle cx="16" cy="12" r="4.5" fill="var(--primary)" />
              <circle cx="16" cy="5.5" r="2" fill="var(--primary)" />
            </svg>
          </span>
          <span className="font-display text-ink text-lg tracking-tight">
            <span className="hidden sm:inline">
              Tai Chi <span className="text-primary italic">in the Sand</span>
            </span>
            <span className="sm:hidden">Tai Chi</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-1.5 text-sm transition-colors sm:px-4 ${
                      active
                        ? 'bg-primary/15 text-ink font-medium'
                        : 'text-ink-muted hover:bg-surface-2 hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
