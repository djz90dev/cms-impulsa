'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Users,
  FolderOpen,
  Wrench,
  BookMarked,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  Globe,
  Search,
  BarChart3,
  Zap,
  Layout,
  Bot,
  Kanban,
  CalendarDays,
  ClipboardList,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navSections = [
  {
    label: 'Overview',
    items: [
      { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { href: '/admin/seo', label: 'SEO Dashboard', icon: Search },
      { href: '/admin/marketing', label: 'Marketing', icon: BarChart3 },
    ],
  },
  {
    label: 'Content',
    items: [
      { href: '/admin/posts', label: 'Posts', icon: FileText },
      { href: '/admin/pages', label: 'Pages', icon: Layout },
      { href: '/admin/landing-pages', label: 'Landing Pages', icon: Globe },
      { href: '/admin/dictionary', label: 'Dictionary', icon: BookOpen },
      { href: '/admin/authors', label: 'Authors', icon: Users },
      { href: '/admin/categories', label: 'Categories', icon: FolderOpen },
    ],
  },
  {
    label: 'Resources',
    items: [
      { href: '/admin/tools', label: 'Tools', icon: Wrench },
      { href: '/admin/ebooks', label: 'Ebooks', icon: BookMarked },
    ],
  },
  {
    label: 'Assessment',
    items: [
      { href: '/admin/tests', label: 'Tests', icon: ClipboardCheck },
      { href: '/admin/test-results', label: 'Test Results', icon: ClipboardList },
    ],
  },
  {
    label: 'Sales',
    items: [
      { href: '/admin/crm', label: 'CRM', icon: Kanban },
      { href: '/admin/calendar', label: 'Calendar', icon: CalendarDays },
    ],
  },
  {
    label: 'AI',
    items: [
      { href: '/admin/ai-hub', label: 'AI Hub', icon: Bot },
    ],
  },
  {
    label: 'System',
    items: [
      { href: '/admin/users', label: 'Users', icon: Users },
    ],
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r bg-card transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="flex h-14 items-center justify-between border-b px-4">
        {!collapsed && (
          <Link href="/admin" className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold tracking-tight">CMS Admin</span>
          </Link>
        )}
        {collapsed && (
          <BookOpen className="mx-auto h-6 w-6 text-primary" />
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-md p-1 hover:bg-accent transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-2">
        {navSections.map((section) => (
          <div key={section.label} className="mb-4">
            {!collapsed && (
              <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {section.label}
              </p>
            )}
            {collapsed && (
              <div className="mb-1 border-b border-border" />
            )}
            {section.items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                    collapsed && 'justify-center px-2'
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
