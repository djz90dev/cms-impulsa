'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, ExternalLink, Eye, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { DataTable } from '@/components/admin/data-table';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { toast } from 'sonner';

type WebPage = {
  id: string;
  title: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  content: string;
  is_published: boolean;
  language: 'en' | 'es';
  updated_at: string;
  created_at: string;
};

const demoPages: WebPage[] = [
  { id: '1', title: 'Home', slug: '/', meta_title: 'Leadership Coaching & Resources', meta_description: 'Transform your leadership with coaching, tools, and resources.', content: '# Home\n\nWelcome to our platform...', is_published: true, language: 'en', updated_at: '2026-04-30T10:00:00Z', created_at: '2026-01-15T08:00:00Z' },
  { id: '2', title: 'About Us', slug: '/about', meta_title: 'About Us - Our Mission', meta_description: 'Learn about our mission to empower leaders worldwide.', content: '# About Us\n\nOur mission is...', is_published: true, language: 'en', updated_at: '2026-04-28T14:00:00Z', created_at: '2026-01-15T08:00:00Z' },
  { id: '3', title: 'Services', slug: '/services', meta_title: 'Our Services', meta_description: 'Coaching, assessments, and resources for leaders.', content: '# Services\n\nWe offer...', is_published: true, language: 'en', updated_at: '2026-04-25T09:00:00Z', created_at: '2026-02-01T10:00:00Z' },
  { id: '4', title: 'Contact', slug: '/contact', meta_title: 'Contact Us', meta_description: 'Get in touch with our team.', content: '# Contact\n\nReach out to us...', is_published: true, language: 'en', updated_at: '2026-04-20T11:00:00Z', created_at: '2026-02-01T10:00:00Z' },
  { id: '5', title: 'Nosotros', slug: '/nosotros', meta_title: 'Sobre Nosotros', meta_description: 'Conoce nuestra mision de empoderar lideres.', content: '# Sobre Nosotros\n\nNuestra mision es...', is_published: true, language: 'es', updated_at: '2026-04-22T16:00:00Z', created_at: '2026-03-01T08:00:00Z' },
  { id: '6', title: 'Privacy Policy', slug: '/privacy', meta_title: 'Privacy Policy', meta_description: 'Our privacy policy and data handling practices.', content: '# Privacy Policy\n\nLast updated...', is_published: true, language: 'en', updated_at: '2026-04-10T08:00:00Z', created_at: '2026-01-15T08:00:00Z' },
  { id: '7', title: 'Coaching Page', slug: '/coaching', meta_title: 'Executive Coaching', meta_description: '1-on-1 executive coaching for leaders.', content: '# Executive Coaching\n\nTransform your career...', is_published: false, language: 'en', updated_at: '2026-04-29T13:00:00Z', created_at: '2026-04-29T13:00:00Z' },
];

export default function PagesPage() {
  const [pages, setPages] = useState<WebPage[]>(demoPages);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    meta_title: '',
    meta_description: '',
    content: '',
    is_published: false,
    language: 'en' as 'en' | 'es',
  });

  function openCreate() {
    setEditingId(null);
    setForm({ title: '', slug: '', meta_title: '', meta_description: '', content: '', is_published: false, language: 'en' });
    setDialogOpen(true);
  }

  function openEdit(p: WebPage) {
    setEditingId(p.id);
    setForm({ title: p.title, slug: p.slug, meta_title: p.meta_title, meta_description: p.meta_description, content: p.content, is_published: p.is_published, language: p.language });
    setDialogOpen(true);
  }

  function handleSubmit() {
    if (!form.title.trim() || !form.slug.trim()) {
      toast.error('Title and slug are required');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (editingId) {
        setPages((prev) => prev.map((p) => p.id === editingId ? { ...p, ...form, updated_at: new Date().toISOString() } : p));
        toast.success('Page updated');
      } else {
        const newPage: WebPage = { id: Date.now().toString(), ...form, updated_at: new Date().toISOString(), created_at: new Date().toISOString() };
        setPages((prev) => [newPage, ...prev]);
        toast.success('Page created');
      }
      setDialogOpen(false);
      setSaving(false);
    }, 500);
  }

  function handleDelete() {
    if (!deleteId) return;
    setPages((prev) => prev.filter((p) => p.id !== deleteId));
    toast.success('Page deleted');
    setDeleteId(null);
  }

  const columns = [
    { key: 'title', label: 'Title', render: (p: WebPage) => <span className="font-medium">{p.title}</span> },
    { key: 'slug', label: 'URL', render: (p: WebPage) => <span className="text-xs font-mono text-muted-foreground">{p.slug}</span> },
    { key: 'language', label: 'Lang', render: (p: WebPage) => <Badge variant="outline">{p.language.toUpperCase()}</Badge> },
    { key: 'is_published', label: 'Status', render: (p: WebPage) => p.is_published ? <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Published</Badge> : <Badge variant="secondary">Draft</Badge> },
    { key: 'meta_title', label: 'SEO Title', render: (p: WebPage) => <span className="text-xs truncate max-w-[200px] block">{p.meta_title || '--'}</span> },
    { key: 'updated_at', label: 'Updated', render: (p: WebPage) => new Date(p.updated_at).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pages</h1>
          <p className="text-muted-foreground">Edit and manage website pages with SEO metadata.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" /> New Page
        </Button>
      </div>

      <DataTable
        data={pages as unknown as Record<string, unknown>[]}
        columns={columns as never}
        loading={false}
        searchPlaceholder="Search pages..."
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(item as WebPage)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId((item as WebPage).id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Page' : 'New Page'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Title *</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Page title" />
              </div>
              <div className="space-y-2">
                <Label>Slug *</Label>
                <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="/about" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Language</Label>
                <Select value={form.language} onValueChange={(v: 'en' | 'es') => setForm({ ...form, language: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 flex items-end gap-2 pb-1">
                <Switch checked={form.is_published} onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
                <Label>Published</Label>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Meta Title (SEO)</Label>
              <Input value={form.meta_title} onChange={(e) => setForm({ ...form, meta_title: e.target.value })} placeholder="SEO title" />
            </div>
            <div className="space-y-2">
              <Label>Meta Description (SEO)</Label>
              <Textarea value={form.meta_description} onChange={(e) => setForm({ ...form, meta_description: e.target.value })} rows={2} placeholder="Brief description for search engines" />
            </div>
            <div className="space-y-2">
              <Label>Content (Markdown)</Label>
              <Textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={8} placeholder="# Heading\n\nPage content..." className="font-mono text-sm" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)} title="Delete Page" description="This will permanently delete this page." onConfirm={handleDelete} confirmLabel="Delete" destructive />
    </div>
  );
}
