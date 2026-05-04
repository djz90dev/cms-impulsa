'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, ExternalLink, Eye, Copy, LayoutGrid as Layout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DataTable } from '@/components/admin/data-table';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { toast } from 'sonner';

type LandingPage = {
  id: string;
  title: string;
  slug: string;
  headline: string;
  subheadline: string;
  cta_text: string;
  cta_action: 'form' | 'redirect';
  redirect_url: string;
  ac_tags: string;
  is_published: boolean;
  views: number;
  conversions: number;
  created_at: string;
};

const demoPages: LandingPage[] = [
  { id: '1', title: 'Leadership Ebook Landing', slug: 'leadership-ebook', headline: 'Master Leadership in 30 Days', subheadline: 'Download our free ebook and transform your leadership skills.', cta_text: 'Download Free Ebook', cta_action: 'form', redirect_url: '', ac_tags: 'ebook-leadership,lead-nurture', is_published: true, views: 3420, conversions: 890, created_at: '2026-04-15T10:00:00Z' },
  { id: '2', title: 'Personality Test Landing', slug: 'personality-test', headline: 'Discover Your Leadership Style', subheadline: 'Take our free personality assessment and get personalized insights.', cta_text: 'Start Free Test', cta_action: 'redirect', redirect_url: '/tests/personality', ac_tags: 'test-completed', is_published: true, views: 5100, conversions: 2100, created_at: '2026-04-10T08:00:00Z' },
  { id: '3', title: 'Coaching Program', slug: 'coaching-program', headline: '1-on-1 Executive Coaching', subheadline: 'Transform your career with personalized coaching sessions.', cta_text: 'Book a Clarity Call', cta_action: 'form', redirect_url: '', ac_tags: 'high-intent,coaching-lead', is_published: true, views: 1890, conversions: 320, created_at: '2026-04-20T14:00:00Z' },
  { id: '4', title: 'Communication Toolkit', slug: 'communication-toolkit', headline: 'Build Better Communication', subheadline: 'Get our complete communication toolkit with templates and guides.', cta_text: 'Get the Toolkit', cta_action: 'form', redirect_url: '', ac_tags: 'tool-downloaded,lead-nurture', is_published: false, views: 0, conversions: 0, created_at: '2026-04-28T16:00:00Z' },
  { id: '5', title: 'Webinar Registration', slug: 'webinar-leadership-2026', headline: 'Live: Leadership Masterclass', subheadline: 'Join our free live masterclass on effective leadership strategies.', cta_text: 'Register Now', cta_action: 'form', redirect_url: '', ac_tags: 'webinar-attendee,lead-nurture', is_published: true, views: 2240, conversions: 680, created_at: '2026-04-25T09:00:00Z' },
];

export default function LandingPagesPage() {
  const [pages, setPages] = useState<LandingPage[]>(demoPages);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    headline: '',
    subheadline: '',
    cta_text: '',
    cta_action: 'form' as 'form' | 'redirect',
    redirect_url: '',
    ac_tags: '',
    is_published: false,
  });

  function openCreate() {
    setEditingId(null);
    setForm({ title: '', slug: '', headline: '', subheadline: '', cta_text: '', cta_action: 'form', redirect_url: '', ac_tags: '', is_published: false });
    setDialogOpen(true);
  }

  function openEdit(p: LandingPage) {
    setEditingId(p.id);
    setForm({ title: p.title, slug: p.slug, headline: p.headline, subheadline: p.subheadline, cta_text: p.cta_text, cta_action: p.cta_action, redirect_url: p.redirect_url, ac_tags: p.ac_tags, is_published: p.is_published });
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
        setPages((prev) => prev.map((p) => p.id === editingId ? { ...p, ...form } : p));
        toast.success('Landing page updated');
      } else {
        const newPage: LandingPage = { id: Date.now().toString(), ...form, views: 0, conversions: 0, created_at: new Date().toISOString() };
        setPages((prev) => [newPage, ...prev]);
        toast.success('Landing page created');
      }
      setDialogOpen(false);
      setSaving(false);
    }, 500);
  }

  function handleDelete() {
    if (!deleteId) return;
    setPages((prev) => prev.filter((p) => p.id !== deleteId));
    toast.success('Landing page deleted');
    setDeleteId(null);
  }

  const columns = [
    { key: 'title', label: 'Title', render: (p: LandingPage) => <span className="font-medium">{p.title}</span> },
    { key: 'slug', label: 'URL', render: (p: LandingPage) => <span className="text-xs font-mono text-muted-foreground">/lp/{p.slug}</span> },
    { key: 'cta_action', label: 'CTA Type', render: (p: LandingPage) => <Badge variant={p.cta_action === 'form' ? 'default' : 'secondary'}>{p.cta_action === 'form' ? 'Form' : 'Redirect'}</Badge> },
    { key: 'ac_tags', label: 'AC Tags', render: (p: LandingPage) => <span className="text-xs font-mono">{p.ac_tags || '--'}</span> },
    { key: 'is_published', label: 'Status', render: (p: LandingPage) => p.is_published ? <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Published</Badge> : <Badge variant="secondary">Draft</Badge> },
    { key: 'views', label: 'Views', render: (p: LandingPage) => p.views.toLocaleString() },
    { key: 'conversions', label: 'Conv.', render: (p: LandingPage) => p.conversions.toLocaleString() },
    { key: 'created_at', label: 'Created', render: (p: LandingPage) => new Date(p.created_at).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Landing Pages</h1>
          <p className="text-muted-foreground">Create and manage landing pages with AC integration.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" /> New Landing Page
        </Button>
      </div>

      <DataTable
        data={pages as unknown as Record<string, unknown>[]}
        columns={columns as never}
        loading={false}
        searchPlaceholder="Search landing pages..."
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(item as LandingPage)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId((item as LandingPage).id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Landing Page' : 'New Landing Page'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Title *</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Page title" />
              </div>
              <div className="space-y-2">
                <Label>Slug *</Label>
                <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="page-slug" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Headline</Label>
              <Input value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} placeholder="Main headline" />
            </div>
            <div className="space-y-2">
              <Label>Subheadline</Label>
              <Textarea value={form.subheadline} onChange={(e) => setForm({ ...form, subheadline: e.target.value })} rows={2} placeholder="Supporting text" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>CTA Text</Label>
                <Input value={form.cta_text} onChange={(e) => setForm({ ...form, cta_text: e.target.value })} placeholder="Download Now" />
              </div>
              <div className="space-y-2">
                <Label>CTA Action</Label>
                <Select value={form.cta_action} onValueChange={(v: 'form' | 'redirect') => setForm({ ...form, cta_action: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="form">Show Form (collect email)</SelectItem>
                    <SelectItem value="redirect">Redirect to URL</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {form.cta_action === 'redirect' && (
              <div className="space-y-2">
                <Label>Redirect URL</Label>
                <Input value={form.redirect_url} onChange={(e) => setForm({ ...form, redirect_url: e.target.value })} placeholder="https://..." />
              </div>
            )}
            {form.cta_action === 'form' && (
              <div className="space-y-2">
                <Label>ActiveCampaign Tags</Label>
                <Input value={form.ac_tags} onChange={(e) => setForm({ ...form, ac_tags: e.target.value })} placeholder="tag1, tag2, tag3" />
                <p className="text-xs text-muted-foreground">Comma-separated tags applied in AC when form is submitted</p>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Switch checked={form.is_published} onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
              <Label>Published</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)} title="Delete Landing Page" description="This will permanently delete this landing page." onConfirm={handleDelete} confirmLabel="Delete" destructive />
    </div>
  );
}
