import Link from 'next/link';
import { Search } from 'lucide-react';
import { INDUSTRY_CONFIG } from '@/types/case';

export function TopNav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b h-16">
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-full">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          AI案例
        </Link>

        {/* Center: Industry links from INDUSTRY_CONFIG */}
        <nav className="hidden md:flex gap-6 text-sm">
          {Object.values(INDUSTRY_CONFIG).map((entry) => (
            <Link
              key={entry.key}
              href={`/cases?industry=${entry.key}`}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {entry.name}
            </Link>
          ))}
        </nav>

        {/* Right: Search icon */}
        <Link
          href="/cases"
          className="hidden md:flex items-center text-muted-foreground hover:text-foreground transition-colors"
          aria-label="搜索案例"
        >
          <Search className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}
