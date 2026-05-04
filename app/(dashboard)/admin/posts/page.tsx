'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataTable } from '@/components/admin/data-table';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { demoPosts } from '@/lib/demo-data';
import { toast } from 'sonner';
import type { Post, Author } from '@/lib/types';

type PostRow = Post & { authors?: Author };

type StatusFilter = 'all' | 'published' | 'draft' | 'scheduled';

function filterPosts(posts: PostRow[], status: StatusFilter): PostRow[] {
  switch (status) {
    case 'published':
      return posts.filter((p) => p.published);
    case 'draft':
      return posts.filter((p) => !p.published && (!p.scheduled_at || new Date(p.scheduled_at) <= new Date()));
    case 'scheduled':
      return posts.filter((p) => p.scheduled_at && new Date(p.scheduled_at) > new Date());
    default:
      return posts;
  }
}

function statusCount(posts: PostRow[], status: StatusFilter): number {
  return filterPosts(posts, status).length;
}

const columns = [
  {
    key: 'title',
    label: 'Title',
    render: (item: PostRow) => <span className="font-medium">{item.title}</span>,
  },
  {
    key: 'language',
    label: 'Language',
    render: (item: PostRow) => (
      <Badge variant="outline">{item.language.toUpperCase()}</Badge>
    ),
  },
  {
    key: 'author',
    label: 'Author',
    render: (item: PostRow) => item.authors?.name || '—',
  },
  {
    key: 'status',
    label: 'Status',
    render: (item: PostRow) => {
      if (item.scheduled_at && new Date(item.scheduled_at) > new Date()) {
        return <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800">Scheduled</Badge>;
      }
      return (
        <Badge variant={item.published ? 'default' : 'secondary'}>
          {item.published ? 'Published' : 'Draft'}
        </Badge>
      );
    },
  },
  {
    key: 'is_fixed',
    label: 'Fixed',
    render: (item: PostRow) => (item.is_fixed ? 'Yes' : 'No'),
  },
  {
    key: 'views',
    label: 'Views',
    render: (item: PostRow) => item.views.toLocaleString(),
  },
  {
    key: 'created_at',
    label: 'Created',
    render: (item: PostRow) => new Date(item.created_at).toLocaleDateString(),
  },
];

export default function PostsPage() {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setPosts(demoPosts);
    setLoading(false);
  }, []);

  async function handleDelete() {
    if (!deleteId) return;
    toast.success('Post deleted');
    setPosts((prev) => prev.filter((p) => p.id !== deleteId));
    setDeleteId(null);
  }

  const enPosts = posts.filter((p) => p.language === 'en');
  const esPosts = posts.filter((p) => p.language === 'es');

  function renderPostTable(filteredPosts: PostRow[]) {
    return (
      <DataTable
        data={filteredPosts as unknown as Record<string, unknown>[]}
        columns={columns as never}
        loading={loading}
        searchPlaceholder="Search posts..."
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Link href={`/admin/posts/${(item as PostRow).id}/edit`}>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Pencil className="h-4 w-4" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive"
              onClick={() => setDeleteId((item as PostRow).id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      />
    );
  }

  function renderLanguageSection(languagePosts: PostRow[], lang: 'EN' | 'ES') {
    return (
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">
            All <Badge variant="secondary" className="ml-1.5 rounded-sm px-1.5 py-0.5 text-[10px]">{languagePosts.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="published">
            Published <Badge variant="secondary" className="ml-1.5 rounded-sm px-1.5 py-0.5 text-[10px]">{statusCount(languagePosts, 'published')}</Badge>
          </TabsTrigger>
          <TabsTrigger value="draft">
            Draft <Badge variant="secondary" className="ml-1.5 rounded-sm px-1.5 py-0.5 text-[10px]">{statusCount(languagePosts, 'draft')}</Badge>
          </TabsTrigger>
          <TabsTrigger value="scheduled">
            Scheduled <Badge variant="secondary" className="ml-1.5 rounded-sm px-1.5 py-0.5 text-[10px]">{statusCount(languagePosts, 'scheduled')}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          {renderPostTable(languagePosts)}
        </TabsContent>
        <TabsContent value="published">
          {renderPostTable(filterPosts(languagePosts, 'published'))}
        </TabsContent>
        <TabsContent value="draft">
          {renderPostTable(filterPosts(languagePosts, 'draft'))}
        </TabsContent>
        <TabsContent value="scheduled">
          {renderPostTable(filterPosts(languagePosts, 'scheduled'))}
        </TabsContent>
      </Tabs>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Posts</h1>
          <p className="text-muted-foreground">Manage your blog content.</p>
        </div>
        <Link href="/admin/posts/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="en" className="space-y-6">
        <TabsList className="h-10">
          <TabsTrigger value="en" className="gap-2 px-5">
            <span className="text-sm font-semibold">EN</span>
            <span className="text-muted-foreground">English</span>
            <Badge variant="secondary" className="rounded-sm px-1.5 py-0.5 text-[10px]">{enPosts.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="es" className="gap-2 px-5">
            <span className="text-sm font-semibold">ES</span>
            <span className="text-muted-foreground">Espa&ntilde;ol</span>
            <Badge variant="secondary" className="rounded-sm px-1.5 py-0.5 text-[10px]">{esPosts.length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="en">
          {renderLanguageSection(enPosts, 'EN')}
        </TabsContent>
        <TabsContent value="es">
          {renderLanguageSection(esPosts, 'ES')}
        </TabsContent>
      </Tabs>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        title="Delete Post"
        description="This action cannot be undone. This will permanently delete the post."
        onConfirm={handleDelete}
        confirmLabel="Delete"
        destructive
      />
    </div>
  );
}
