'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, FileText, Tag } from 'lucide-react';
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
import { demoTools } from '@/lib/demo-data';
import { toast } from 'sonner';
import type { Tool } from '@/lib/types';

export default function ToolsPage() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: '',
    description: '',
    file_url: '',
    slug: '',
    cta_action: 'form' as 'form' | 'redirect',
    redirect_url: '',
    ac_tags: '',
    is_published: true,
  });

  function loadTools() {
    setLoading(true);
    setTools(demoTools);
    setLoading(false);
  }

  useEffect(() => { loadTools(); }, []);

  function openCreate() {
    setEditingId(null);
    setForm({ name: '', description: '', file_url: '', slug: '', cta_action: 'form', redirect_url: '', ac_tags: '', is_published: true });
    setDialogOpen(true);
  }

  function openEdit(t: Tool) {
    setEditingId(t.id);
    setForm({
      name: t.name,
      description: t.description,
      file_url: t.file_url,
      slug: (t as Record<string, unknown>).slug as string || '',
      cta_action: ((t as Record<string, unknown>).cta_action as 'form' | 'redirect') || 'form',
      redirect_url: ((t as Record<string, unknown>).redirect_url as string) || '',
      ac_tags: ((t as Record<string, unknown>).ac_tags as string) || '',
      is_published: ((t as Record<string, unknown>).is_published as boolean) ?? true,
    });
    setDialogOpen(true);
  }

  function handleSubmit() {
    if (!form.name.trim()) { toast.error('Name is required'); return; }
    setSaving(true);
    const now = new Date().toISOString();

    if (editingId) {
      setTools((prev) =>
        prev.map((t) =>
          t.id === editingId
            ? { ...t, name: form.name, description: form.description, file_url: form.file_url, updated_at: now }
            : t
        )
      );
      toast.success('Tool updated');
    } else {
      const newTool: Tool = {
        id: `t-${Date.now()}`,
        name: form.name,
        description: form.description,
        file_url: form.file_url,
        created_at: now,
        updated_at: now,
      };
      setTools((prev) => [newTool, ...prev]);
      toast.success('Tool created');
    }

    setDialogOpen(false);
    setSaving(false);
  }

  function handleDelete() {
    if (!deleteId) return;
    toast.success('Tool deleted');
    setTools((prev) => prev.filter((t) => t.id !== deleteId));
    setDeleteId(null);
  }

  const columns = [
    { key: 'name', label: 'Name', render: (t: Tool) => <span className="font-medium">{t.name}</span> },
    { key: 'description', label: 'Description', render: (t: Tool) => <span className="line-clamp-1 max-w-xs">{t.description}</span> },
    {
      key: 'file_url',
      label: 'File',
      render: (t: Tool) =>
        t.file_url ? (
          <Badge variant="secondary" className="gap-1">
            <FileText className="h-3 w-3" /> PDF
          </Badge>
        ) : (
          <span className="text-muted-foreground">No file</span>
        ),
    },
    { key: 'created_at', label: 'Created', render: (t: Tool) => new Date(t.created_at).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tools</h1>
          <p className="text-muted-foreground">Manage downloadable tools and PDF resources with AC integration.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" /> New Tool
        </Button>
      </div>

      <DataTable
        data={tools as unknown as Record<string, unknown>[]}
        columns={columns as never}
        loading={loading}
        searchPlaceholder="Search tools..."
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(item as Tool)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId((item as Tool).id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Tool' : 'New Tool'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Name *</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Tool name" />
            </div>
            <div className="space-y-2">
              <Label>Slug (URL)</Label>
              <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="communication-toolkit" />
              <p className="text-xs text-muted-foreground">Public URL: /resources/tools/<span className="font-mono">{form.slug || 'slug'}</span></p>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
            </div>
            <div className="space-y-2">
              <Label>PDF File URL</Label>
              <Input value={form.file_url} onChange={(e) => setForm({ ...form, file_url: e.target.value })} placeholder="https://storage.example.com/file.pdf" />
            </div>

            {/* CTA & AC Integration */}
            <div className="rounded-lg border p-4 space-y-4 bg-muted/30">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold">Download Button & ActiveCampaign</h3>
              </div>
              <div className="space-y-2">
                <Label>Download Button Action</Label>
                <Select value={form.cta_action} onValueChange={(v: 'form' | 'redirect') => setForm({ ...form, cta_action: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="form">Show Form (collect email + apply AC tags)</SelectItem>
                    <SelectItem value="redirect">Redirect to Landing Page</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {form.cta_action === 'form' && (
                <div className="space-y-2">
                  <Label>ActiveCampaign Tags</Label>
                  <Input value={form.ac_tags} onChange={(e) => setForm({ ...form, ac_tags: e.target.value })} placeholder="tool-downloaded, lead-nurture" />
                  <p className="text-xs text-muted-foreground">Comma-separated tags applied in AC when user submits the form</p>
                </div>
              )}
              {form.cta_action === 'redirect' && (
                <div className="space-y-2">
                  <Label>Landing Page URL</Label>
                  <Input value={form.redirect_url} onChange={(e) => setForm({ ...form, redirect_url: e.target.value })} placeholder="https://yoursite.com/lp/..." />
                </div>
              )}
            </div>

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

      <ConfirmDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)} title="Delete Tool" description="This will permanently delete this tool." onConfirm={handleDelete} confirmLabel="Delete" destructive />
    </div>
  );
}
