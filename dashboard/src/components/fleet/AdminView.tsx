'use client';

import React, { useState } from 'react';
import type { AdminUser, Organization } from '@/types/fleet';
import {
  ShieldTick,
  UserPlus01,
  Trash01,
  Building02,
  Users01,
} from '@untitledui/icons';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { MetricCard } from '@/components/ui/MetricCard';
import {
  TableCard,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/Table';

interface AdminViewProps {
  adminUsers: AdminUser[];
  organizations: Organization[];
  onAddAdminUser: (admin: AdminUser) => void;
  onDeleteAdminUser: (adminId: string) => void;
  onAddOrganization?: (org: Organization) => void;
}

export function AdminView({
  adminUsers,
  organizations,
  onAddAdminUser,
  onDeleteAdminUser,
  onAddOrganization,
}: AdminViewProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmitAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) return;

    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 16);
    const suffix = Date.now().toString().slice(-4);
    const newOrgId = `org-${slug || 'admin'}-${suffix}`;
    const orgCode = `TRV-${(slug || 'ORG').slice(0, 3).toUpperCase()}-${suffix.slice(-2)}`;

    const newOrg: Organization = {
      id: newOrgId,
      name: `${name.trim()} Organization`,
      code: orgCode,
      city: 'HQ',
      country: 'Global',
      currency: 'INR (₹)',
    };

    onAddOrganization?.(newOrg);

    onAddAdminUser({
      id: `admin-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password: password.trim(),
      role: 'REGIONAL_ADMIN',
      organizationId: newOrg.id,
      organizationName: newOrg.name,
      status: 'Active',
      createdAt: new Date().toISOString(),
      permissions: ['Manage Fleet', 'Manage Drivers', 'Dispatch Trips', 'Customer Directory'],
    });

    setName('');
    setEmail('');
    setPhone('');
    setPassword('');
    setIsAddOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          title="Admin Accounts"
          value={adminUsers.length}
          subtitle={`${adminUsers.filter((a) => a.status === 'Active').length} active console users`}
          icon={<Users01 className="h-5 w-5" />}
          accentColor="purple"
        />
        <MetricCard
          title="Organizations"
          value={organizations.length}
          subtitle="Isolated multi-tenant workspaces"
          icon={<Building02 className="h-5 w-5" />}
          accentColor="emerald"
        />
        <MetricCard
          title="Super Admins"
          value={adminUsers.filter((a) => a.role === 'SUPER_ADMIN').length}
          subtitle="Global cross-organization access"
          icon={<ShieldTick className="h-5 w-5" />}
          accentColor="blue"
        />
      </div>

      {/* Admin Users Table */}
      <TableCard
        title="Admin Users"
        badge={
          <Badge color="purple" size="sm" icon={<ShieldTick className="h-3 w-3" />}>
            {adminUsers.length} accounts
          </Badge>
        }
        subtitle="Each new admin user is automatically provisioned with a new Organization ID"
        actions={
          <Button
            color="primary"
            size="md"
            iconLeading={<UserPlus01 className="h-4 w-4" />}
            onPress={() => setIsAddOpen(true)}
          >
            Create Admin User
          </Button>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Organization ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adminUsers.map((admin) => (
              <TableRow key={admin.id}>
                <TableCell className="font-semibold text-slate-900 dark:text-white">
                  {admin.name}
                </TableCell>
                <TableCell className="font-mono text-xs">{admin.email}</TableCell>
                <TableCell className="font-mono text-xs">{admin.phone || '—'}</TableCell>
                <TableCell>
                  <Badge color="brand" size="sm" type="badge-color" className="font-mono">
                    {admin.organizationId || 'ALL'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge color={admin.status === 'Active' ? 'success' : 'error'} size="sm" dot>
                    {admin.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {admin.role !== 'SUPER_ADMIN' && (
                    <Button
                      color="tertiary"
                      size="sm"
                      iconLeading={<Trash01 className="h-3.5 w-3.5 text-rose-600" />}
                      onPress={() => onDeleteAdminUser(admin.id)}
                    >
                      Revoke
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableCard>

      {/* Simplified Create Admin User Modal */}
      <Modal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Create Admin User"
        subtitle="Automatically generates a new Organization ID for this admin"
        icon={<UserPlus01 className="h-5 w-5" />}
        size="md"
      >
        <form onSubmit={handleSubmitAdmin} className="flex flex-col gap-4">
          <Input
            label="Name"
            placeholder="e.g. Priya Nair"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="priya@travora.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button color="secondary" onPress={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" color="primary">
              Create Admin &amp; Organization ID
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
