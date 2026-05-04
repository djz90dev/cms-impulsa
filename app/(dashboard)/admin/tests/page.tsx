'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, ChevronRight, CircleCheck as CheckCircle2, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { DataTable } from '@/components/admin/data-table';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { demoTests, demoTestQuestions } from '@/lib/demo-data';
import { toast } from 'sonner';
import type { Test, TestQuestion, TestOption } from '@/lib/types';

type QuestionForm = {
  question_text: string;
  options: { option_text: string; is_correct: boolean }[];
};

export default function TestsPage() {
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [viewingTest, setViewingTest] = useState<Test | null>(null);
  const [testQuestions, setTestQuestions] = useState<(TestQuestion & { options: TestOption[] })[]>([]);

  const [form, setForm] = useState({ title: '', description: '' });
  const [questions, setQuestions] = useState<QuestionForm[]>([
    { question_text: '', options: [{ option_text: '', is_correct: true }, { option_text: '', is_correct: false }] },
  ]);

  function loadTests() {
    setLoading(true);
    setTests(demoTests);
    setLoading(false);
  }

  useEffect(() => { loadTests(); }, []);

  function openCreate() {
    setEditingId(null);
    setForm({ title: '', description: '' });
    setQuestions([{ question_text: '', options: [{ option_text: '', is_correct: true }, { option_text: '', is_correct: false }] }]);
    setDialogOpen(true);
  }

  function openEdit(test: Test) {
    setEditingId(test.id);
    setForm({ title: test.title, description: test.description });

    const qs = demoTestQuestions.filter((q) => q.test_id === test.id);

    if (qs.length > 0) {
      const mapped: QuestionForm[] = qs.map((q) => ({
        question_text: q.question_text,
        options: (q.options || []).map((o) => ({
          option_text: o.option_text,
          is_correct: o.is_correct,
        })),
      }));
      setQuestions(mapped);
    } else {
      setQuestions([{ question_text: '', options: [{ option_text: '', is_correct: true }, { option_text: '', is_correct: false }] }]);
    }
    setDialogOpen(true);
  }

  function viewTest(test: Test) {
    setViewingTest(test);
    const qs = demoTestQuestions.filter((q) => q.test_id === test.id);
    setTestQuestions(qs);
  }

  function addQuestion() {
    setQuestions([...questions, { question_text: '', options: [{ option_text: '', is_correct: true }, { option_text: '', is_correct: false }] }]);
  }

  function removeQuestion(idx: number) {
    setQuestions(questions.filter((_, i) => i !== idx));
  }

  function updateQuestion(idx: number, text: string) {
    const updated = [...questions];
    updated[idx].question_text = text;
    setQuestions(updated);
  }

  function addOption(qIdx: number) {
    const updated = [...questions];
    updated[qIdx].options.push({ option_text: '', is_correct: false });
    setQuestions(updated);
  }

  function removeOption(qIdx: number, oIdx: number) {
    const updated = [...questions];
    updated[qIdx].options = updated[qIdx].options.filter((_, i) => i !== oIdx);
    setQuestions(updated);
  }

  function updateOption(qIdx: number, oIdx: number, text: string) {
    const updated = [...questions];
    updated[qIdx].options[oIdx].option_text = text;
    setQuestions(updated);
  }

  function setCorrectOption(qIdx: number, oIdx: number) {
    const updated = [...questions];
    updated[qIdx].options = updated[qIdx].options.map((o, i) => ({
      ...o,
      is_correct: i === oIdx,
    }));
    setQuestions(updated);
  }

  function handleSubmit() {
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    const hasEmptyQ = questions.some((q) => !q.question_text.trim());
    const hasEmptyO = questions.some((q) => q.options.some((o) => !o.option_text.trim()));
    if (hasEmptyQ || hasEmptyO) { toast.error('All questions and options must be filled'); return; }

    setSaving(true);

    const now = new Date().toISOString();

    if (editingId) {
      const updatedTest: Test = { id: editingId, title: form.title, description: form.description, created_at: tests.find((t) => t.id === editingId)?.created_at || now, updated_at: now };
      setTests((prev) => prev.map((t) => (t.id === editingId ? updatedTest : t)));

      const newQuestions: (TestQuestion & { options: TestOption[] })[] = questions.map((q, qIdx) => {
        const qId = `q-${editingId}-${qIdx}`;
        return {
          id: qId,
          test_id: editingId,
          question_text: q.question_text,
          created_at: now,
          options: q.options.map((o, oIdx) => ({
            id: `o-${qId}-${oIdx}`,
            question_id: qId,
            option_text: o.option_text,
            is_correct: o.is_correct,
            created_at: now,
          })),
        };
      });
      // Update the demoTestQuestions reference by filtering out old and adding new
      const filteredDemoQuestions = demoTestQuestions.filter((q) => q.test_id !== editingId);
      filteredDemoQuestions.push(...newQuestions);
      demoTestQuestions.length = 0;
      filteredDemoQuestions.forEach((q) => demoTestQuestions.push(q));

      toast.success('Test updated');
    } else {
      const newId = `test-${Date.now()}`;
      const newTest: Test = { id: newId, title: form.title, description: form.description, created_at: now, updated_at: now };
      setTests((prev) => [newTest, ...prev]);

      const newQuestions: (TestQuestion & { options: TestOption[] })[] = questions.map((q, qIdx) => {
        const qId = `q-${newId}-${qIdx}`;
        return {
          id: qId,
          test_id: newId,
          question_text: q.question_text,
          created_at: now,
          options: q.options.map((o, oIdx) => ({
            id: `o-${qId}-${oIdx}`,
            question_id: qId,
            option_text: o.option_text,
            is_correct: o.is_correct,
            created_at: now,
          })),
        };
      });
      demoTestQuestions.push(...newQuestions);

      toast.success('Test created');
    }

    setDialogOpen(false);
    setSaving(false);
  }

  function handleDelete() {
    if (!deleteId) return;
    toast.success('Test deleted');
    setTests((prev) => prev.filter((t) => t.id !== deleteId));
    // Remove associated questions from demo data
    for (let i = demoTestQuestions.length - 1; i >= 0; i--) {
      if (demoTestQuestions[i].test_id === deleteId) {
        demoTestQuestions.splice(i, 1);
      }
    }
    setDeleteId(null);
  }

  const columns = [
    { key: 'title', label: 'Title', render: (t: Test) => <span className="font-medium">{t.title}</span> },
    { key: 'description', label: 'Description', render: (t: Test) => <span className="line-clamp-1 max-w-xs">{t.description}</span> },
    { key: 'created_at', label: 'Created', render: (t: Test) => new Date(t.created_at).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tests</h1>
          <p className="text-muted-foreground">Create and manage quizzes and exams.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" /> New Test
        </Button>
      </div>

      <DataTable
        data={tests as unknown as Record<string, unknown>[]}
        columns={columns as never}
        loading={loading}
        searchPlaceholder="Search tests..."
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => viewTest(item as Test)}>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(item as Test)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId((item as Test).id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      />

      {/* View Test Dialog */}
      <Dialog open={!!viewingTest} onOpenChange={(o) => !o && setViewingTest(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{viewingTest?.title}</DialogTitle>
          </DialogHeader>
          {viewingTest?.description && (
            <p className="text-sm text-muted-foreground">{viewingTest.description}</p>
          )}
          <div className="space-y-4">
            {testQuestions.map((q, qIdx) => (
              <Card key={q.id || qIdx}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">
                    Q{qIdx + 1}: {q.question_text}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {(q.options || []).map((opt, oIdx) => (
                      <div
                        key={opt.id || oIdx}
                        className="flex items-center gap-2 rounded-md border p-2 text-sm"
                      >
                        {opt.is_correct ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className={opt.is_correct ? 'font-medium' : ''}>
                          {opt.option_text}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
            {testQuestions.length === 0 && (
              <p className="text-sm text-muted-foreground">No questions in this test.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Create/Edit Test Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Test' : 'New Test'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Test title" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Questions</Label>
                <Button type="button" variant="outline" size="sm" onClick={addQuestion}>
                  <Plus className="mr-1 h-3 w-3" /> Add Question
                </Button>
              </div>

              {questions.map((q, qIdx) => (
                <Card key={qIdx}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">Question {qIdx + 1}</CardTitle>
                      {questions.length > 1 && (
                        <Button type="button" variant="ghost" size="sm" className="text-destructive" onClick={() => removeQuestion(qIdx)}>
                          Remove
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Input
                      value={q.question_text}
                      onChange={(e) => updateQuestion(qIdx, e.target.value)}
                      placeholder="Enter question text"
                    />
                    <div className="space-y-2">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setCorrectOption(qIdx, oIdx)}
                            className="shrink-0"
                          >
                            {opt.is_correct ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                            ) : (
                              <Circle className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                            )}
                          </button>
                          <Input
                            value={opt.option_text}
                            onChange={(e) => updateOption(qIdx, oIdx, e.target.value)}
                            placeholder={`Option ${oIdx + 1}`}
                            className="flex-1"
                          />
                          {q.options.length > 2 && (
                            <Button type="button" variant="ghost" size="icon" className="h-8 w-8 shrink-0 text-destructive" onClick={() => removeOption(qIdx, oIdx)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button type="button" variant="ghost" size="sm" onClick={() => addOption(qIdx)}>
                        <Plus className="mr-1 h-3 w-3" /> Add Option
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)} title="Delete Test" description="This will permanently delete this test and all its questions." onConfirm={handleDelete} confirmLabel="Delete" destructive />
    </div>
  );
}
