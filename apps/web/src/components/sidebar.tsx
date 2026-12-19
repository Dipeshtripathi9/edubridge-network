'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Briefcase,
  Building2,
  Database,
  GraduationCap,
  Headset,
  HelpCircle,
  Home,
  Info,
  Laptop,
  Newspaper,
  Repeat,
  Rocket,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';

export const NAV = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/internship', label: 'Internship', icon: Rocket },
  { href: '/quizzes', label: 'Quizzes', icon: HelpCircle },
  { href: '/transfer', label: 'Transfer Hub', icon: Repeat },
  { href: '/referral', label: 'Referral', icon: Briefcase },
  { href: '/blog', label: 'Blog', icon: Newspaper },
  { href: '/about', label: 'About', icon: Info },
];

// Admin-only nav items, appended after the shared nav.
export const ADMIN_NAV = [
  { href: '/admin', label: 'Admin', icon: ShieldCheck },
  { href: '/admin/raw', label: 'Raw', icon: Database },
  { href: '/admin/campus-ambassador', label: 'Campus Ambassador', icon: Users },
  { href: '/admin/college-manager', label: 'College Manager', icon: GraduationCap },
  { href: '/admin/blog-manager', label: 'Blog Manager', icon: Newspaper },
  { href: '/admin/virtual-internship-manager', label: 'Virtual Internship Manager', icon: Laptop },
  { href: '/admin/industry-internship-manager', label: 'Industry Internship Manager', icon: Building2 },
  { href: '/manage/mentors', label: 'Mentors', icon: Headset },
  { href: '/manage/quizzes', label: 'Quizzes', icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();
  const role = useAuthStore((s) => s.user?.role);
  const isAdmin = role === 'ADMIN' || role === 'SUPER_ADMIN';
  const nav = [...NAV, ...(isAdmin ? ADMIN_NAV : [])];
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-card/40 md:flex md:flex-col">
      <Link href="/home" className="flex items-center gap-2 px-6 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent-foreground text-primary-foreground shadow-sm shadow-primary/30">
          <GraduationCap className="h-5 w-5" />
        </span>
        <span className="text-lg font-bold tracking-tight">EduBridge Network</span>
      </Link>
      <nav className="flex-1 space-y-1 px-3">
        {nav.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                active
                  ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                  : 'text-muted-foreground hover:translate-x-0.5 hover:bg-accent hover:text-accent-foreground',
              )}
            >
              <Icon className={cn('h-4 w-4 transition-transform duration-200', !active && 'group-hover:scale-110')} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <p className="px-6 py-4 text-xs text-muted-foreground">Your Future, EduBridge Network</p>
    </aside>
  );
}
