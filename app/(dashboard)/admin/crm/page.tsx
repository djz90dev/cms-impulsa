'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
import {
  Plus,
  GripVertical,
  Phone,
  Mail,
  Calendar,
  UserPlus,
  TrendingUp,
  DollarSign,
  Users,
  ArrowRight,
  X,
} from 'lucide-react';

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  value: number;
  source: string;
  notes: string;
  column: string;
  avatar: string;
  createdAt: string;
};

const columns = [
  { id: 'new', title: 'Lead Nuevo', color: 'bg-slate-500' },
  { id: 'discover', title: 'Discover Call', color: 'bg-blue-500' },
  { id: 'clarity', title: 'Clarity Call', color: 'bg-violet-500' },
  { id: 'offer', title: 'Oferta', color: 'bg-amber-500' },
  { id: 'closed', title: 'Cierre', color: 'bg-emerald-500' },
];

const demoLeads: Lead[] = [
  { id: '1', name: 'Ana Garcia', email: 'ana@techcorp.com', phone: '+1 555-0101', company: 'TechCorp', value: 5000, source: 'ebook-download', notes: 'Interested in executive coaching', column: 'new', avatar: 'AG', createdAt: '2026-04-30' },
  { id: '2', name: 'Robert Chen', email: 'robert@innovate.io', phone: '+1 555-0202', company: 'Innovate.io', value: 8000, source: 'test-completed', notes: 'Completed personality test, high intent', column: 'new', avatar: 'RC', createdAt: '2026-04-29' },
  { id: '3', name: 'Maria Lopez', email: 'maria@growthco.com', phone: '+34 612-345-678', company: 'GrowthCo', value: 12000, source: 'webinar', notes: 'Attended leadership webinar', column: 'discover', avatar: 'ML', createdAt: '2026-04-28' },
  { id: '4', name: 'James Wilson', email: 'james@bigfirm.com', phone: '+1 555-0303', company: 'BigFirm Inc', value: 15000, source: 'referral', notes: 'Referred by existing client', column: 'discover', avatar: 'JW', createdAt: '2026-04-27' },
  { id: '5', name: 'Sofia Martinez', email: 'sofia@startup.co', phone: '+34 698-765-432', company: 'Startup.co', value: 6000, source: 'ebook-download', notes: 'Downloaded communication ebook', column: 'clarity', avatar: 'SM', createdAt: '2026-04-26' },
  { id: '6', name: 'David Park', email: 'david@enterprise.com', phone: '+1 555-0404', company: 'Enterprise Ltd', value: 20000, source: 'landing-page', notes: 'Filled coaching form, ready for offer', column: 'offer', avatar: 'DP', createdAt: '2026-04-25' },
  { id: '7', name: 'Elena Rodriguez', email: 'elena@globalcorp.com', phone: '+34 611-222-333', company: 'GlobalCorp', value: 10000, source: 'test-completed', notes: 'Signed contract - annual coaching', column: 'closed', avatar: 'ER', createdAt: '2026-04-24' },
  { id: '8', name: 'Thomas Brown', email: 'thomas@leadership.org', phone: '+44 20-7946-0958', company: 'Leadership.org', value: 7500, source: 'newsletter', notes: 'Long-time subscriber, ready to convert', column: 'clarity', avatar: 'TB', createdAt: '2026-04-23' },
  { id: '9', name: 'Carla Santos', email: 'carla@mediaco.com', phone: '+34 655-444-111', company: 'MediaCo', value: 9000, source: 'webinar', notes: 'Very engaged, asked about pricing', column: 'offer', avatar: 'CS', createdAt: '2026-04-22' },
  { id: '10', name: 'Michael Davis', email: 'michael@consulting.biz', phone: '+1 555-0505', company: 'Consulting.biz', value: 18000, source: 'referral', notes: 'Closed - 6 month program', column: 'closed', avatar: 'MD', createdAt: '2026-04-21' },
];

const sourceLabels: Record<string, string> = {
  'ebook-download': 'Ebook',
  'test-completed': 'Test',
  'webinar': 'Webinar',
  'referral': 'Referral',
  'landing-page': 'Landing',
  'newsletter': 'Newsletter',
};

export default function CRMPage() {
  const [leads, setLeads] = useState<Lead[]>(demoLeads);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', value: 0, source: 'ebook-download', notes: '', column: 'new',
  });

  function getLeadsByColumn(columnId: string) {
    return leads.filter((l) => l.column === columnId);
  }

  function moveLead(leadId: string, newColumn: string) {
    setLeads((prev) => prev.map((l) => l.id === leadId ? { ...l, column: newColumn } : l));
  }

  function handleAddLead() {
    if (!form.name.trim() || !form.email.trim()) return;
    const newLead: Lead = {
      id: Date.now().toString(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      value: form.value,
      source: form.source,
      notes: form.notes,
      column: form.column,
      avatar: form.name.split(' ').map((n) => n.charAt(0)).join('').toUpperCase().slice(0, 2),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setLeads((prev) => [...prev, newLead]);
    setDialogOpen(false);
    setForm({ name: '', email: '', phone: '', company: '', value: 0, source: 'ebook-download', notes: '', column: 'new' });
  }

  const totalValue = leads.reduce((sum, l) => sum + l.value, 0);
  const pipelineValue = leads.filter((l) => l.column !== 'closed').reduce((sum, l) => sum + l.value, 0);
  const closedValue = leads.filter((l) => l.column === 'closed').reduce((sum, l) => sum + l.value, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">CRM</h1>
          <p className="text-muted-foreground">Track leads through your sales pipeline.</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" /> Add Lead
        </Button>
      </div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{leads.length}</p>
              <p className="text-xs text-muted-foreground">Total Leads</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <TrendingUp className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">${pipelineValue.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Pipeline Value</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
              <DollarSign className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">${closedValue.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Closed Won</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <TrendingUp className="h-5 w-5 text-amber-700 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{leads.filter((l) => l.column === 'closed').length > 0 ? Math.round((leads.filter((l) => l.column === 'closed').length / leads.length) * 100) : 0}%</p>
              <p className="text-xs text-muted-foreground">Close Rate</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => {
          const colLeads = getLeadsByColumn(col.id);
          const colValue = colLeads.reduce((sum, l) => sum + l.value, 0);
          return (
            <div key={col.id} className="min-w-[280px] flex-1">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${col.color}`} />
                  <h3 className="text-sm font-semibold">{col.title}</h3>
                  <Badge variant="secondary" className="text-xs px-1.5 py-0">{colLeads.length}</Badge>
                </div>
                <span className="text-xs text-muted-foreground">${colValue.toLocaleString()}</span>
              </div>
              <div className="space-y-2 min-h-[200px] rounded-lg border bg-muted/30 p-2">
                {colLeads.map((lead) => (
                  <div key={lead.id} className="rounded-lg border bg-card p-3 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                          <AvatarFallback className="text-[10px] bg-primary text-primary-foreground">{lead.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">{lead.company}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-primary">${lead.value.toLocaleString()}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">{sourceLabels[lead.source] || lead.source}</Badge>
                      {lead.phone && (
                        <button className="text-muted-foreground hover:text-foreground">
                          <Phone className="h-3 w-3" />
                        </button>
                      )}
                      <a href={`mailto:${lead.email}`} className="text-muted-foreground hover:text-foreground">
                        <Mail className="h-3 w-3" />
                      </a>
                    </div>
                    {lead.notes && (
                      <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{lead.notes}</p>
                    )}
                    {/* Move buttons */}
                    <div className="mt-2 flex items-center gap-1 pt-2 border-t">
                      {col.id !== 'new' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 px-1.5 text-[10px]"
                          onClick={() => moveLead(lead.id, columns[columns.findIndex((c) => c.id === col.id) - 1]?.id || col.id)}
                        >
                          <ArrowRight className="h-3 w-3 rotate-180 mr-0.5" /> Back
                        </Button>
                      )}
                      {col.id !== 'closed' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 px-1.5 text-[10px] ml-auto"
                          onClick={() => moveLead(lead.id, columns[columns.findIndex((c) => c.id === col.id) + 1]?.id || col.id)}
                        >
                          Next <ArrowRight className="h-3 w-3 ml-0.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Lead Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Lead</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
              </div>
              <div className="space-y-2">
                <Label>Company</Label>
                <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company name" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@company.com" />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 555-0000" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Deal Value ($)</Label>
                <Input type="number" value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} placeholder="5000" />
              </div>
              <div className="space-y-2">
                <Label>Source</Label>
                <Select value={form.source} onValueChange={(v) => setForm({ ...form, source: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ebook-download">Ebook Download</SelectItem>
                    <SelectItem value="test-completed">Test Completed</SelectItem>
                    <SelectItem value="webinar">Webinar</SelectItem>
                    <SelectItem value="referral">Referral</SelectItem>
                    <SelectItem value="landing-page">Landing Page</SelectItem>
                    <SelectItem value="newsletter">Newsletter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} placeholder="Additional notes..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleAddLead}>Add Lead</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
