'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ClipboardCheck, Users, ChartBar as BarChart3, TrendingUp, Eye, Download, Mail, Calendar, CircleCheck as CheckCircle, Circle as XCircle, User } from 'lucide-react';

type TestResult = {
  id: string;
  testName: string;
  testId: string;
  userName: string;
  userEmail: string;
  userAvatar: string;
  score: number;
  totalQuestions: number;
  completedAt: string;
  acContactId: string | null;
  details: { question: string; correct: boolean; answer: string }[];
};

const demoResults: TestResult[] = [
  { id: '1', testName: 'Leadership Style Assessment', testId: 't1', userName: 'Ana Garcia', userEmail: 'ana@techcorp.com', userAvatar: 'AG', score: 8, totalQuestions: 10, completedAt: '2026-04-30T09:15:00Z', acContactId: 'ac-001', details: [{ question: 'What is your preferred leadership style?', correct: true, answer: 'Transformational' }, { question: 'How do you handle conflict?', correct: true, answer: 'Direct communication' }, { question: 'What motivates your team?', correct: false, answer: 'Financial rewards' }] },
  { id: '2', testName: 'Leadership Style Assessment', testId: 't1', userName: 'Robert Chen', userEmail: 'robert@innovate.io', userAvatar: 'RC', score: 9, totalQuestions: 10, completedAt: '2026-04-29T14:30:00Z', acContactId: 'ac-002', details: [{ question: 'What is your preferred leadership style?', correct: true, answer: 'Servant leadership' }, { question: 'How do you handle conflict?', correct: true, answer: 'Active listening' }] },
  { id: '3', testName: 'Communication Skills Test', testId: 't2', userName: 'Maria Lopez', userEmail: 'maria@growthco.com', userAvatar: 'ML', score: 7, totalQuestions: 10, completedAt: '2026-04-28T11:00:00Z', acContactId: 'ac-003', details: [{ question: 'What is active listening?', correct: true, answer: 'Fully focusing on the speaker' }, { question: 'Best way to give feedback?', correct: false, answer: 'Public recognition' }] },
  { id: '4', testName: 'Communication Skills Test', testId: 't2', userName: 'James Wilson', userEmail: 'james@bigfirm.com', userAvatar: 'JW', score: 6, totalQuestions: 10, completedAt: '2026-04-27T16:45:00Z', acContactId: null, details: [] },
  { id: '5', testName: 'Personality Assessment', testId: 't3', userName: 'Sofia Martinez', userEmail: 'sofia@startup.co', userAvatar: 'SM', score: 10, totalQuestions: 10, completedAt: '2026-04-26T10:20:00Z', acContactId: 'ac-005', details: [] },
  { id: '6', testName: 'Leadership Style Assessment', testId: 't1', userName: 'David Park', userEmail: 'david@enterprise.com', userAvatar: 'DP', score: 5, totalQuestions: 10, completedAt: '2026-04-25T08:30:00Z', acContactId: 'ac-006', details: [] },
  { id: '7', testName: 'Personality Assessment', testId: 't3', userName: 'Elena Rodriguez', userEmail: 'elena@globalcorp.com', userAvatar: 'ER', score: 8, totalQuestions: 10, completedAt: '2026-04-24T13:15:00Z', acContactId: 'ac-007', details: [] },
  { id: '8', testName: 'Communication Skills Test', testId: 't2', userName: 'Thomas Brown', userEmail: 'thomas@leadership.org', userAvatar: 'TB', score: 9, totalQuestions: 10, completedAt: '2026-04-23T15:00:00Z', acContactId: null, details: [] },
];

const tests = [
  { id: 't1', name: 'Leadership Style Assessment', totalResults: 3, avgScore: 7.3 },
  { id: 't2', name: 'Communication Skills Test', totalResults: 3, avgScore: 7.3 },
  { id: 't3', name: 'Personality Assessment', totalResults: 2, avgScore: 9.0 },
];

export default function TestResultsPage() {
  const [selectedResult, setSelectedResult] = useState<TestResult | null>(null);

  const totalResults = demoResults.length;
  const avgScore = Math.round((demoResults.reduce((s, r) => s + r.score, 0) / totalResults) * 10) / 10;
  const withAC = demoResults.filter((r) => r.acContactId).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Test Results</h1>
          <p className="text-muted-foreground">View individual results and sync with ActiveCampaign.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-1">
          <Download className="h-3.5 w-3.5" /> Export CSV
        </Button>
      </div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <ClipboardCheck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalResults}</p>
              <p className="text-xs text-muted-foreground">Total Results</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
              <BarChart3 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{avgScore}</p>
              <p className="text-xs text-muted-foreground">Avg. Score</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <Users className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{withAC}</p>
              <p className="text-xs text-muted-foreground">Synced to AC</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <TrendingUp className="h-5 w-5 text-amber-700 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tests.length}</p>
              <p className="text-xs text-muted-foreground">Active Tests</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Results</TabsTrigger>
          {tests.map((t) => (
            <TabsTrigger key={t.id} value={t.id}>{t.name}</TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all">
          <ResultsTable results={demoResults} onSelect={setSelectedResult} />
        </TabsContent>
        {tests.map((t) => (
          <TabsContent key={t.id} value={t.id}>
            <ResultsTable results={demoResults.filter((r) => r.testId === t.id)} onSelect={setSelectedResult} />
          </TabsContent>
        ))}
      </Tabs>

      {/* Result Detail Dialog */}
      {selectedResult && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <User className="h-4 w-4" />
                {selectedResult.userName} - {selectedResult.testName}
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setSelectedResult(null)}>Close</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{selectedResult.userEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{new Date(selectedResult.completedAt).toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={selectedResult.acContactId ? 'default' : 'secondary'}>
                  {selectedResult.acContactId ? `AC: ${selectedResult.acContactId}` : 'Not in AC'}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg border">
              <div className="text-center">
                <p className="text-3xl font-bold">{selectedResult.score}</p>
                <p className="text-xs text-muted-foreground">out of {selectedResult.totalQuestions}</p>
              </div>
              <div className="flex-1">
                <div className="h-3 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(selectedResult.score / selectedResult.totalQuestions) * 100}%` }} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{Math.round((selectedResult.score / selectedResult.totalQuestions) * 100)}% correct</p>
              </div>
            </div>
            {selectedResult.details.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Answer Details</p>
                {selectedResult.details.map((d, i) => (
                  <div key={i} className="flex items-center gap-2 rounded-lg border p-3">
                    {d.correct ? <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" /> : <XCircle className="h-4 w-4 text-red-600 shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{d.question}</p>
                      <p className="text-xs text-muted-foreground">Answer: {d.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ResultsTable({ results, onSelect }: { results: TestResult[]; onSelect: (r: TestResult) => void }) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="space-y-0">
          <div className="grid grid-cols-6 gap-4 px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b">
            <span>User</span>
            <span>Test</span>
            <span className="text-right">Score</span>
            <span className="text-right">Completed</span>
            <span>AC Sync</span>
            <span className="text-right">Actions</span>
          </div>
          {results.map((r) => (
            <div key={r.id} className="grid grid-cols-6 gap-4 items-center px-4 py-3 border-b last:border-0 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-2">
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="text-[10px] bg-primary text-primary-foreground">{r.userAvatar}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{r.userName}</p>
                  <p className="text-xs text-muted-foreground truncate">{r.userEmail}</p>
                </div>
              </div>
              <span className="text-sm">{r.testName}</span>
              <span className="text-sm text-right font-medium">{r.score}/{r.totalQuestions}</span>
              <span className="text-sm text-right text-muted-foreground">{new Date(r.completedAt).toLocaleDateString()}</span>
              <Badge variant={r.acContactId ? 'default' : 'outline'} className="text-xs w-fit">{r.acContactId ? 'Synced' : 'Pending'}</Badge>
              <div className="flex justify-end">
                <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs" onClick={() => onSelect(r)}>
                  <Eye className="h-3 w-3" /> View
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
