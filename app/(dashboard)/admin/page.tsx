'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MetricCard } from '@/components/admin/metric-card';
import { FileText, Eye, Users, Calendar, Clock, Globe, FolderOpen, BookOpen } from 'lucide-react';
import { demoPosts, demoAuthors, demoCategories, demoDictionaryTerms } from '@/lib/demo-data';
import type { Post, Author, Category, DictionaryTerm } from '@/lib/types';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalViews: 0,
    totalAuthors: 0,
    totalCategories: 0,
    totalDictionary: 0,
  });
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [scheduledPosts, setScheduledPosts] = useState<Post[]>([]);
  const [recentAuthors, setRecentAuthors] = useState<Author[]>([]);
  const [recentCategories, setRecentCategories] = useState<Category[]>([]);
  const [recentTerms, setRecentTerms] = useState<DictionaryTerm[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const posts = demoPosts;
    const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);

    setStats({
      totalPosts: posts.length,
      totalViews,
      totalAuthors: demoAuthors.length,
      totalCategories: demoCategories.length,
      totalDictionary: demoDictionaryTerms.length,
    });

    setRecentPosts(posts.slice(0, 5));
    setScheduledPosts(
      posts
        .filter((p) => p.scheduled_at && new Date(p.scheduled_at) > new Date())
        .slice(0, 5)
    );
    setRecentAuthors(demoAuthors.slice(0, 5));
    setRecentCategories(demoCategories.slice(0, 5));
    setRecentTerms(demoDictionaryTerms.slice(0, 5));
    setLoading(false);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your content management system.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <MetricCard
          title="Total Posts"
          value={stats.totalPosts}
          icon={FileText}
          description="All time"
          loading={loading}
        />
        <MetricCard
          title="Total Views"
          value={stats.totalViews.toLocaleString()}
          icon={Eye}
          description="Across all posts"
          loading={loading}
        />
        <MetricCard
          title="Authors"
          value={stats.totalAuthors}
          icon={Users}
          description="Content creators"
          loading={loading}
        />
        <MetricCard
          title="Categories"
          value={stats.totalCategories}
          icon={FolderOpen}
          description="Content taxonomy"
          loading={loading}
        />
        <MetricCard
          title="Dictionary Terms"
          value={stats.totalDictionary}
          icon={Globe}
          description="EN/ES entries"
          loading={loading}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="h-4 w-4" />
              Latest Posts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-12 animate-pulse rounded bg-muted" />
                ))}
              </div>
            ) : recentPosts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No posts yet.</p>
            ) : (
              <div className="space-y-3">
                {recentPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{post.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {post.authors?.name || 'Unknown'} &middot;{' '}
                        {new Date(post.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Badge variant={post.published ? 'default' : 'secondary'}>
                        {post.published ? 'Published' : 'Draft'}
                      </Badge>
                      <Badge variant="outline">{post.language.toUpperCase()}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Calendar className="h-4 w-4" />
              Scheduled Posts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="h-12 animate-pulse rounded bg-muted" />
                ))}
              </div>
            ) : scheduledPosts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No scheduled posts.</p>
            ) : (
              <div className="space-y-3">
                {scheduledPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{post.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Scheduled: {new Date(post.scheduled_at!).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant="outline">{post.language.toUpperCase()}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="h-4 w-4" />
              Recent Authors
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentAuthors.length === 0 ? (
              <p className="text-sm text-muted-foreground">No authors yet.</p>
            ) : (
              <div className="space-y-2">
                {recentAuthors.map((a) => (
                  <div key={a.id} className="flex items-center gap-3 rounded-lg border p-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {a.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{a.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(a.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FolderOpen className="h-4 w-4" />
              Recent Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentCategories.length === 0 ? (
              <p className="text-sm text-muted-foreground">No categories yet.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {recentCategories.map((c) => (
                  <Badge key={c.id} variant="secondary" className="text-sm">
                    {c.name}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BookOpen className="h-4 w-4" />
              Recent Dictionary Terms
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentTerms.length === 0 ? (
              <p className="text-sm text-muted-foreground">No terms yet.</p>
            ) : (
              <div className="space-y-2">
                {recentTerms.map((t) => (
                  <div key={t.id} className="flex items-center justify-between rounded-lg border p-2">
                    <p className="text-sm font-medium">{t.title}</p>
                    <Badge variant="outline">{t.language.toUpperCase()}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
