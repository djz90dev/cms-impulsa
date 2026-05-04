'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Link as LinkIcon, Unlink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { demoDictionaryTerms } from '@/lib/demo-data';
import { toast } from 'sonner';
import type { DictionaryTerm } from '@/lib/types';

type DictRow = DictionaryTerm & { equivalent_title?: string };

export default function DictionaryPage() {
  const [terms, setTerms] = useState<DictRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    content: '',
    language: 'en' as 'en' | 'es',
    equivalent_id: '',
    term_date: new Date().toISOString().slice(0, 10),
  });

  function loadTerms() {
    setLoading(true);
    setTerms([...demoDictionaryTerms].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
    setLoading(false);
  }

  useEffect(() => {
    loadTerms();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm({
      title: '',
      content: '',
      language: 'en',
      equivalent_id: '',
      term_date: new Date().toISOString().slice(0, 10),
    });
    setDialogOpen(true);
  }

  function openEdit(term: DictRow) {
    setEditingId(term.id);
    setForm({
      title: term.title,
      content: term.content,
      language: term.language,
      equivalent_id: term.equivalent_id || '',
      term_date: term.term_date,
    });
    setDialogOpen(true);
  }

  function handleSubmit() {
    if (!form.title.trim()) {
      toast.error('Title is required');
      return;
    }

    setSaving(true);
    const now = new Date().toISOString();

    if (editingId) {
      setTerms((prev) =>
        prev.map((t) =>
          t.id === editingId
            ? {
                ...t,
                title: form.title,
                content: form.content,
                language: form.language,
                equivalent_id: form.equivalent_id || null,
                term_date: form.term_date,
                updated_at: now,
              }
            : t
        )
      );
      toast.success('Term updated');
    } else {
      const newTerm: DictRow = {
        id: `d${Date.now()}`,
        title: form.title,
        content: form.content,
        language: form.language,
        equivalent_id: form.equivalent_id || null,
        term_date: form.term_date,
        created_at: now,
        updated_at: now,
      };
      setTerms((prev) => [newTerm, ...prev]);
      toast.success('Term created');
    }

    setDialogOpen(false);
    setSaving(false);
  }

  function handleDelete() {
    if (!deleteId) return;
    toast.success('Term deleted');
    setTerms((prev) => prev.filter((t) => t.id !== deleteId));
    setDeleteId(null);
  }

  const oppositeLang = form.language === 'en' ? 'es' : 'en';
  const equivalentOptions = terms.filter(
    (t) => t.language === oppositeLang && t.id !== editingId
  );

  const columns = [
    {
      key: 'title',
      label: 'Title',
      render: (item: DictRow) => <span className="font-medium">{item.title}</span>,
    },
    {
      key: 'language',
      label: 'Language',
      render: (item: DictRow) => (
        <Badge variant="outline">{item.language.toUpperCase()}</Badge>
      ),
    },
    {
      key: 'content',
      label: 'Content',
      render: (item: DictRow) => (
        <span className="line-clamp-1 max-w-xs">{item.content}</span>
      ),
    },
    {
      key: 'equivalent',
      label: 'Equivalent',
      render: (item: DictRow) => {
        const eq = terms.find((t) => t.id === item.equivalent_id);
        return eq ? (
          <Badge variant="secondary" className="gap-1">
            <LinkIcon className="h-3 w-3" />
            {eq.title}
          </Badge>
        ) : (
          <span className="text-muted-foreground flex items-center gap-1">
            <Unlink className="h-3 w-3" />
            None
          </span>
        );
      },
    },
    {
      key: 'term_date',
      label: 'Date',
      render: (item: DictRow) => item.term_date,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dictionary</h1>
          <p className="text-muted-foreground">Manage multilingual terms with EN/ES equivalences.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          New Term
        </Button>
      </div>

      <DataTable
        data={terms as unknown as Record<string, unknown>[]}
        columns={columns as never}
        loading={loading}
        searchPlaceholder="Search terms..."
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => openEdit(item as DictRow)}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive"
              onClick={() => setDeleteId((item as DictRow).id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Term' : 'New Dictionary Term'}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Title *</Label>
                <Input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Term title"
                />
              </div>
              <div className="space-y-2">
                <Label>Language</Label>
                <Select
                  value={form.language}
                  onValueChange={(v) => {
                    setForm({ ...form, language: v as 'en' | 'es', equivalent_id: '' });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Content</Label>
              <Textarea
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Definition or content for this term"
                rows={4}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Date</Label>
                <Input
                  type="date"
                  value={form.term_date}
                  onChange={(e) => setForm({ ...form, term_date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Link to {oppositeLang.toUpperCase()} Equivalent</Label>
                <Select
                  value={form.equivalent_id}
                  onValueChange={(v) => setForm({ ...form, equivalent_id: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select equivalent" />
                  </SelectTrigger>
                  <SelectContent>
                    {equivalentOptions.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={saving}>
              {saving ? 'Saving...' : editingId ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        title="Delete Term"
        description="This will permanently delete this dictionary term."
        onConfirm={handleDelete}
        confirmLabel="Delete"
        destructive
      />
    </div>
  );
}
