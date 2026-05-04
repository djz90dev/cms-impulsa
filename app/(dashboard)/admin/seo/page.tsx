'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MetricCard } from '@/components/admin/metric-card';
import { Search, Eye, MousePointerClick, TrendingUp, TrendingDown, ArrowUpRight, Globe, ChartBar as BarChart3, Target, Zap, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, ExternalLink } from 'lucide-react';

const topPages = [
  { page: '/blog/leadership-guide', views: 12450, change: 12.3, avgTime: '3:42' },
  { page: '/blog/team-management', views: 9830, change: 8.7, avgTime: '4:15' },
  { page: '/resources/ebook-leadership', views: 7620, change: -2.1, avgTime: '2:30' },
  { page: '/blog/communication-skills', views: 6100, change: 15.4, avgTime: '3:58' },
  { page: '/tools/personality-test', views: 5480, change: 22.1, avgTime: '5:12' },
  { page: '/blog/delegation-tips', views: 4320, change: -5.3, avgTime: '2:45' },
  { page: '/dictionary/empathy', views: 3890, change: 6.8, avgTime: '1:55' },
  { page: '/resources/ebook-communication', views: 3210, change: 9.2, avgTime: '2:10' },
];

const topKeywords = [
  { keyword: 'leadership skills', position: 3, volume: 8100, change: 2 },
  { keyword: 'team management', position: 5, volume: 6600, change: -1 },
  { keyword: 'communication tips', position: 7, volume: 5400, change: 4 },
  { keyword: 'empathy definition', position: 2, volume: 4400, change: 0 },
  { keyword: 'delegation strategies', position: 11, volume: 3600, change: 3 },
  { keyword: 'personality test', position: 8, volume: 9900, change: -2 },
  { keyword: 'coaching vs mentoring', position: 4, volume: 2900, change: 1 },
  { keyword: 'active listening', position: 6, volume: 5200, change: 5 },
];

const seoIssues = [
  { type: 'error', message: '12 pages missing meta description', severity: 'high' },
  { type: 'warning', message: '8 images without alt text', severity: 'medium' },
  { type: 'warning', message: '3 pages with duplicate H1 tags', severity: 'medium' },
  { type: 'info', message: '5 pages could improve heading structure', severity: 'low' },
  { type: 'error', message: '2 broken internal links detected', severity: 'high' },
  { type: 'info', message: '15 pages missing Open Graph tags', severity: 'low' },
];

const severityStyles: Record<string, string> = {
  high: 'text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30',
  medium: 'text-amber-700 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30',
  low: 'text-blue-700 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30',
};

export default function SEODashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">SEO Dashboard</h1>
          <p className="text-muted-foreground">Google Analytics metrics and search performance.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Globe className="h-3 w-3" /> GA Connected
          </Badge>
          <Button variant="outline" size="sm" className="gap-1">
            <ExternalLink className="h-3.5 w-3.5" /> Open GA
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <MetricCard title="Organic Traffic" value="24,580" icon={Eye} description="Last 30 days" trend={{ value: 12.3, positive: true }} />
        <MetricCard title="Avg. Position" value="6.4" icon={Search} description="Google Search" trend={{ value: -0.8, positive: false }} />
        <MetricCard title="Click Rate" value="3.8%" icon={MousePointerClick} description="Search results" trend={{ value: 0.5, positive: true }} />
        <MetricCard title="Impressions" value="645K" icon={BarChart3} description="Last 30 days" trend={{ value: 8.2, positive: true }} />
        <MetricCard title="Indexed Pages" value="142" icon={Globe} description="Out of 148" />
      </div>

      <Tabs defaultValue="pages" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pages">Top Pages</TabsTrigger>
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
          <TabsTrigger value="issues">SEO Issues</TabsTrigger>
        </TabsList>

        <TabsContent value="pages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="h-4 w-4" />
                Top Performing Pages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-4 gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <span>Page</span>
                  <span className="text-right">Views</span>
                  <span className="text-right">Change</span>
                  <span className="text-right">Avg. Time</span>
                </div>
                {topPages.map((page) => (
                  <div key={page.page} className="grid grid-cols-4 gap-4 items-center rounded-lg border p-4">
                    <span className="text-sm font-medium truncate">{page.page}</span>
                    <span className="text-sm text-right">{page.views.toLocaleString()}</span>
                    <span className={`text-sm text-right flex items-center justify-end gap-1 ${page.change >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                      {page.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {Math.abs(page.change)}%
                    </span>
                    <span className="text-sm text-right text-muted-foreground">{page.avgTime}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-4 w-4" />
                Keyword Rankings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-4 gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <span>Keyword</span>
                  <span className="text-right">Position</span>
                  <span className="text-right">Volume</span>
                  <span className="text-right">Change</span>
                </div>
                {topKeywords.map((kw) => (
                  <div key={kw.keyword} className="grid grid-cols-4 gap-4 items-center rounded-lg border p-4">
                    <span className="text-sm font-medium">{kw.keyword}</span>
                    <span className="text-sm text-right">
                      <Badge variant={kw.position <= 3 ? 'default' : kw.position <= 10 ? 'secondary' : 'outline'}>
                        #{kw.position}
                      </Badge>
                    </span>
                    <span className="text-sm text-right">{kw.volume.toLocaleString()}</span>
                    <span className={`text-sm text-right flex items-center justify-end gap-1 ${kw.change > 0 ? 'text-emerald-700 dark:text-emerald-400' : kw.change < 0 ? 'text-red-700 dark:text-red-400' : 'text-muted-foreground'}`}>
                      {kw.change > 0 ? <ArrowUpRight className="h-3 w-3" /> : kw.change < 0 ? <TrendingDown className="h-3 w-3" /> : <span className="h-3 w-3" />}
                      {kw.change !== 0 ? `${Math.abs(kw.change)}` : '--'}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="issues" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="h-4 w-4" />
                SEO Health Issues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {seoIssues.map((issue, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg border p-4">
                    <Badge className={severityStyles[issue.severity]}>
                      {issue.severity === 'high' ? <AlertTriangle className="h-3 w-3 mr-1" /> : issue.severity === 'medium' ? <Zap className="h-3 w-3 mr-1" /> : <CheckCircle className="h-3 w-3 mr-1" />}
                      {issue.severity}
                    </Badge>
                    <span className="text-sm">{issue.message}</span>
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
