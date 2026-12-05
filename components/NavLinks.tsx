'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type NavLink = {
  label: string;
  href: string;
};

const defaultLinks: NavLink[] = [{ label: 'Meetings', href: '/meetings' }];

type NavLinksProps = {
  links?: NavLink[];
  className?: string;
};

export default function NavLinks({
  links = defaultLinks,
  className = '',
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav
      className={`flex flex-wrap items-center gap-2 p-2 ${className}`}
      aria-label="Primary navigation"
    >
      {links.map((link) => {
        const matchesPath =
          pathname === link.href || pathname.startsWith(`${link.href}/`);
        const hasMoreSpecificMatch = links.some(
          (otherLink) =>
            otherLink.href.length > link.href.length &&
            (pathname === otherLink.href ||
              pathname.startsWith(`${otherLink.href}/`))
        );
        const isActive = matchesPath && !hasMoreSpecificMatch;

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex min-h-11 items-center rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isActive
                ? 'bg-white text-slate-950'
                : 'text-white hover:bg-white/10 focus-visible:bg-white/10'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
