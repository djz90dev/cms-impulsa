'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { DataTable } from '@/components/admin/data-table';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { demoAuthors } from '@/lib/demo-data';
import { toast } from 'sonner';
import type { Author } from '@/lib/types';

export default function AuthorsPage() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({ name: '', slug: '', bio: '', avatar_url: '' });

  function loadAuthors() {
    setLoading(true);
    setAuthors([...demoAuthors].sort((a, b) => a.name.localeCompare(b.name)));
    setLoading(false);
  }

  useEffect(() => { loadAuthors(); }, []);

  function generateSlug(name: string) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  function openCreate() {
    setEditingId(null);
    setForm({ name: '', slug: '', bio: '', avatar_url: '' });
    setDialogOpen(true);
  }

  function openEdit(a: Author) {
    setEditingId(a.id);
    setForm({ name: a.name, slug: a.slug, bio: a.bio, avatar_url: a.avatar_url });
    setDialogOpen(true);
  }

  function handleSubmit() {
    if (!form.name.trim()) { toast.error('Name is required'); return; }
    setSaving(true);
    const slug = form.slug || generateSlug(form.name);
    const now = new Date().toISOString();

    if (editingId) {
      setAuthors((prev) =>
        prev.map((a) =>
          a.id === editingId
            ? { ...a, name: form.name, slug, bio: form.bio, avatar_url: form.avatar_url, updated_at: now }
            : a
        )
      );
      toast.success('Author updated');
    } else {
      const newAuthor: Author = {
        id: `a${Date.now()}`,
        name: form.name,
        slug,
        bio: form.bio,
        avatar_url: form.avatar_url,
        created_at: now,
        updated_at: now,
      };
      setAuthors((prev) => [...prev, newAuthor].sort((a, b) => a.name.localeCompare(b.name)));
      toast.success('Author created');
    }

    setDialogOpen(false);
    setSaving(false);
  }

  function handleDelete() {
    if (!deleteId) return;
    toast.success('Author deleted');
    setAuthors((prev) => prev.filter((a) => a.id !== deleteId));
    setDeleteId(null);
  }

  const columns = [
    { key: 'name', label: 'Name', render: (a: Author) => <span className="font-medium">{a.name}</span> },
    { key: 'slug', label: 'Slug' },
    { key: 'bio', label: 'Bio', render: (a: Author) => <span className="line-clamp-1 max-w-xs">{a.bio}</span> },
    { key: 'created_at', label: 'Created', render: (a: Author) => new Date(a.created_at).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Authors</h1>
          <p className="text-muted-foreground">Manage content authors.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" /> New Author
        </Button>
      </div>

      <DataTable
        data={authors as unknown as Record<string, unknown>[]}
        columns={columns as never}
        loading={loading}
        searchPlaceholder="Search authors..."
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(item as Author)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId((item as Author).id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Author' : 'New Author'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); if (!form.slug) setForm((f) => ({ ...f, slug: generateSlug(e.target.value) })); }} placeholder="Author name" />
              </div>
              <div className="space-y-2">
                <Label>Slug</Label>
                <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} />
            </div>
            <div className="space-y-2">
              <Label>Avatar URL</Label>
              <Input value={form.avatar_url} onChange={(e) => setForm({ ...form, avatar_url: e.target.value })} placeholder="https://..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)} title="Delete Author" description="This will permanently delete this author." onConfirm={handleDelete} confirmLabel="Delete" destructive />
    </div>
  );
}
