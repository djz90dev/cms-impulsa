'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Shield, UserCheck, UserX, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { demoUsers } from '@/lib/demo-data';
import { toast } from 'sonner';
import type { UserRole } from '@/lib/types';

type RoleFilter = 'all' | 'admin' | 'editor' | 'viewer';
type StatusFilter = 'all' | 'active' | 'inactive';

function filterUsers(users: UserRole[], role: RoleFilter, status: StatusFilter): UserRole[] {
  let filtered = users;
  if (role !== 'all') filtered = filtered.filter((u) => u.role === role);
  if (status !== 'active') filtered = filtered.filter((u) => u.is_active);
  if (status !== 'inactive') filtered = filtered.filter((u) => !u.is_active);
  if (status === 'all') return filtered;
  return filtered;
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    role: 'viewer' as string,
    is_active: true,
  });

  function loadUsers() {
    setLoading(true);
    setUsers(demoUsers);
    setLoading(false);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm({ first_name: '', last_name: '', email: '', phone: '', role: 'viewer', is_active: true });
    setDialogOpen(true);
  }

  function openEdit(user: UserRole) {
    setEditingId(user.id);
    setForm({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      is_active: user.is_active,
    });
    setDialogOpen(true);
  }

  function handleSubmit() {
    if (!form.first_name.trim() || !form.last_name.trim() || !form.email.trim()) {
      toast.error('First name, last name, and email are required');
      return;
    }
    setSaving(true);
    const now = new Date().toISOString();

    if (editingId) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingId
            ? { ...u, first_name: form.first_name, last_name: form.last_name, email: form.email, phone: form.phone, role: form.role as UserRole['role'], is_active: form.is_active }
            : u
        )
      );
      toast.success('User updated');
    } else {
      const newUser: UserRole = {
        id: `u-${Date.now()}`,
        user_id: crypto.randomUUID(),
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        phone: form.phone,
        role: form.role as UserRole['role'],
        is_active: form.is_active,
        avatar_url: '',
        last_login: null,
        created_at: now,
      };
      setUsers((prev) => [newUser, ...prev]);
      toast.success('User created');
    }

    setDialogOpen(false);
    setSaving(false);
  }

  function handleDelete() {
    if (!deleteId) return;
    toast.success('User removed');
    setUsers((prev) => prev.filter((u) => u.id !== deleteId));
    setDeleteId(null);
  }

  const roleBadge: Record<string, 'default' | 'secondary' | 'outline'> = {
    admin: 'default',
    editor: 'secondary',
    viewer: 'outline',
  };

  const activeCount = users.filter((u) => u.is_active).length;
  const inactiveCount = users.filter((u) => !u.is_active).length;
  const adminCount = users.filter((u) => u.role === 'admin').length;
  const editorCount = users.filter((u) => u.role === 'editor').length;
  const viewerCount = users.filter((u) => u.role === 'viewer').length;

  const columns = [
    {
      key: 'name',
      label: 'User',
      render: (u: UserRole) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={u.avatar_url} alt={u.first_name} />
            <AvatarFallback className="text-[10px] bg-primary text-primary-foreground">
              {u.first_name.charAt(0)}{u.last_name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{u.first_name} {u.last_name}</p>
            <p className="text-xs text-muted-foreground">{u.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      render: (u: UserRole) => (
        <Badge variant={roleBadge[u.role]} className="gap-1">
          <Shield className="h-3 w-3" />
          {u.role}
        </Badge>
      ),
    },
    {
      key: 'phone',
      label: 'Phone',
      render: (u: UserRole) => u.phone || <span className="text-muted-foreground">--</span>,
    },
    {
      key: 'is_active',
      label: 'Status',
      render: (u: UserRole) =>
        u.is_active ? (
          <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800">
            Active
          </Badge>
        ) : (
          <Badge variant="secondary" className="text-muted-foreground">
            Inactive
          </Badge>
        ),
    },
    {
      key: 'last_login',
      label: 'Last Login',
      render: (u: UserRole) =>
        u.last_login
          ? new Date(u.last_login).toLocaleDateString()
          : <span className="text-muted-foreground">Never</span>,
    },
    {
      key: 'created_at',
      label: 'Created',
      render: (u: UserRole) => new Date(u.created_at).toLocaleDateString(),
    },
  ];

  function renderTable(filteredUsers: UserRole[]) {
    return (
      <DataTable
        data={filteredUsers as unknown as Record<string, unknown>[]}
        columns={columns as never}
        loading={loading}
        searchPlaceholder="Search users..."
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(item as UserRole)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId((item as UserRole).id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Users</h1>
          <p className="text-muted-foreground">Manage user roles, profiles, and permissions.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          New User
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{users.length}</p>
              <p className="text-xs text-muted-foreground">Total Users</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
              <UserCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{activeCount}</p>
              <p className="text-xs text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30">
              <UserX className="h-5 w-5 text-red-700 dark:text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{inactiveCount}</p>
              <p className="text-xs text-muted-foreground">Inactive</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <Shield className="h-5 w-5 text-amber-700 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{adminCount}</p>
              <p className="text-xs text-muted-foreground">Admins</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs by role */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">
            All <Badge variant="secondary" className="ml-1.5 rounded-sm px-1.5 py-0.5 text-[10px]">{users.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="admin">
            Admin <Badge variant="secondary" className="ml-1.5 rounded-sm px-1.5 py-0.5 text-[10px]">{adminCount}</Badge>
          </TabsTrigger>
          <TabsTrigger value="editor">
            Editor <Badge variant="secondary" className="ml-1.5 rounded-sm px-1.5 py-0.5 text-[10px]">{editorCount}</Badge>
          </TabsTrigger>
          <TabsTrigger value="viewer">
            Viewer <Badge variant="secondary" className="ml-1.5 rounded-sm px-1.5 py-0.5 text-[10px]">{viewerCount}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          {renderTable(users)}
        </TabsContent>
        <TabsContent value="admin">
          {renderTable(users.filter((u) => u.role === 'admin'))}
        </TabsContent>
        <TabsContent value="editor">
          {renderTable(users.filter((u) => u.role === 'editor'))}
        </TabsContent>
        <TabsContent value="viewer">
          {renderTable(users.filter((u) => u.role === 'viewer'))}
        </TabsContent>
      </Tabs>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit User' : 'New User'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>First Name *</Label>
                <Input
                  value={form.first_name}
                  onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                  placeholder="Carlos"
                />
              </div>
              <div className="space-y-2">
                <Label>Last Name *</Label>
                <Input
                  value={form.last_name}
                  onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                  placeholder="Mendoza"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="carlos@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <div className="flex items-center gap-2 pt-2">
                  <Switch
                    checked={form.is_active}
                    onCheckedChange={(v) => setForm({ ...form, is_active: v })}
                  />
                  <span className="text-sm">{form.is_active ? 'Active' : 'Inactive'}</span>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(o) => !o && setDeleteId(null)}
        title="Remove User"
        description="This will permanently remove this user from the system."
        onConfirm={handleDelete}
        confirmLabel="Remove"
        destructive
      />
    </div>
  );
}
