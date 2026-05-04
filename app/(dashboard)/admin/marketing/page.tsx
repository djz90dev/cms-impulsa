'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MetricCard } from '@/components/admin/metric-card';
import { Mail, Users, TrendingUp, TrendingDown, Send, Eye, MousePointerClick, UserPlus, ChartBar as BarChart3, ExternalLink, Zap, Tag, ListChecks } from 'lucide-react';

const campaignStats = [
  { name: 'Welcome Series', status: 'active', sent: 2450, opens: 1832, clicks: 412, convRate: 16.8 },
  { name: 'Ebook Launch - Leadership', status: 'active', sent: 5200, opens: 3640, clicks: 890, convRate: 24.4 },
  { name: 'Test Follow-up', status: 'active', sent: 3100, opens: 2480, clicks: 620, convRate: 20.0 },
  { name: 'Weekly Newsletter', status: 'draft', sent: 8900, opens: 5340, clicks: 890, convRate: 10.0 },
  { name: 'Re-engagement', status: 'paused', sent: 1200, opens: 360, clicks: 48, convRate: 4.0 },
];

const acTags = [
  { tag: 'ebook-downloaded', contacts: 3420, category: 'Resources' },
  { tag: 'test-completed', contacts: 2180, category: 'Assessment' },
  { tag: 'newsletter-subscriber', contacts: 8900, category: 'Content' },
  { tag: 'lead-nurture', contacts: 1560, category: 'Sales' },
  { tag: 'high-intent', contacts: 890, category: 'Sales' },
  { tag: 'webinar-attendee', contacts: 1240, category: 'Events' },
  { tag: 'blog-reader', contacts: 5600, category: 'Content' },
  { tag: 'tool-downloaded', contacts: 1890, category: 'Resources' },
];

const automations = [
  { name: 'Welcome Email Sequence', status: 'active', triggers: 2450, completed: 2100 },
  { name: 'Post-Test Follow-up', status: 'active', triggers: 3100, completed: 2800 },
  { name: 'Ebook Download Nurture', status: 'active', triggers: 5200, completed: 4100 },
  { name: 'Lead Scoring Update', status: 'paused', triggers: 8900, completed: 8900 },
  { name: 'Re-engagement Campaign', status: 'draft', triggers: 0, completed: 0 },
];

const statusStyles: Record<string, string> = {
  active: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  draft: 'bg-muted text-muted-foreground',
  paused: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
};

export default function MarketingDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Marketing Dashboard</h1>
          <p className="text-muted-foreground">ActiveCampaign metrics and automation performance.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Zap className="h-3 w-3" /> AC Connected
          </Badge>
          <Button variant="outline" size="sm" className="gap-1">
            <ExternalLink className="h-3.5 w-3.5" /> Open AC
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <MetricCard title="Total Contacts" value="12,450" icon={Users} description="All lists" trend={{ value: 8.3, positive: true }} />
        <MetricCard title="Emails Sent" value="20,850" icon={Send} description="Last 30 days" trend={{ value: 12.1, positive: true }} />
        <MetricCard title="Avg. Open Rate" value="42.3%" icon={Eye} description="Industry: 21%" trend={{ value: 3.2, positive: true }} />
        <MetricCard title="Click Rate" value="8.7%" icon={MousePointerClick} description="Last 30 days" trend={{ value: 1.4, positive: true }} />
        <MetricCard title="New Leads" value="1,240" icon={UserPlus} description="Last 30 days" trend={{ value: 15.6, positive: true }} />
      </div>

      <Tabs defaultValue="campaigns" className="space-y-4">
        <TabsList>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="automations">Automations</TabsTrigger>
          <TabsTrigger value="tags">AC Tags</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Mail className="h-4 w-4" />
                Campaign Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-6 gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <span>Campaign</span>
                  <span>Status</span>
                  <span className="text-right">Sent</span>
                  <span className="text-right">Opens</span>
                  <span className="text-right">Clicks</span>
                  <span className="text-right">Conv.</span>
                </div>
                {campaignStats.map((c) => (
                  <div key={c.name} className="grid grid-cols-6 gap-4 items-center rounded-lg border p-4">
                    <span className="text-sm font-medium truncate">{c.name}</span>
                    <Badge className={statusStyles[c.status]}>{c.status}</Badge>
                    <span className="text-sm text-right">{c.sent.toLocaleString()}</span>
                    <span className="text-sm text-right">{c.opens.toLocaleString()}</span>
                    <span className="text-sm text-right">{c.clicks.toLocaleString()}</span>
                    <span className="text-sm text-right font-medium">{c.convRate}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="automations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ListChecks className="h-4 w-4" />
                Active Automations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-4 gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <span>Automation</span>
                  <span>Status</span>
                  <span className="text-right">Triggers</span>
                  <span className="text-right">Completed</span>
                </div>
                {automations.map((a) => (
                  <div key={a.name} className="grid grid-cols-4 gap-4 items-center rounded-lg border p-4">
                    <span className="text-sm font-medium">{a.name}</span>
                    <Badge className={statusStyles[a.status]}>{a.status}</Badge>
                    <span className="text-sm text-right">{a.triggers.toLocaleString()}</span>
                    <span className="text-sm text-right">{a.completed.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tags" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Tag className="h-4 w-4" />
                ActiveCampaign Tags
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <span>Tag</span>
                  <span>Category</span>
                  <span className="text-right">Contacts</span>
                </div>
                {acTags.map((t) => (
                  <div key={t.tag} className="grid grid-cols-3 gap-4 items-center rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                      <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-sm font-medium font-mono">{t.tag}</span>
                    </div>
                    <Badge variant="outline">{t.category}</Badge>
                    <span className="text-sm text-right">{t.contacts.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
