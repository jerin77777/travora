'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import type { AdminUser, Organization } from '@/types/fleet';
import {
  INITIAL_ORGANIZATIONS,
  INITIAL_VEHICLES,
  INITIAL_DRIVERS,
} from '@/data/mockData';
import { AdminLogin } from '@/components/fleet/AdminLogin';
import { AdminView } from '@/components/fleet/AdminView';
import {
  subscribeAdminUsers,
  subscribeOrganizations,
  addAdminUserToFirestore,
  deleteAdminUserFromFirestore,
  addOrganizationToFirestore,
} from '@/services/firebase';
import { ShieldTick, LogOut01, Sun, Moon01, ArrowLeft, CheckCircle, XClose } from '@untitledui/icons';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function AdminPortalPage() {
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [organizations, setOrganizations] = useState<Organization[]>(INITIAL_ORGANIZATIONS);
  const [toastMessage, setToastMessage] = useState<{ title: string; detail: string } | null>(null);

  const superAdminEmail = process.env.NEXT_PUBLIC_SUPERADMIN_EMAIL || 'superadmin@travora.com';
  const superAdminPassword = process.env.NEXT_PUBLIC_SUPERADMIN_PASSWORD || 'Tr@v0ra#Sup3rAdm!n_2026$X9';

  const INITIAL_SUPER_ADMIN: AdminUser = useMemo(
    () => ({
      id: 'admin-super-root',
      name: process.env.NEXT_PUBLIC_SUPERADMIN_NAME || 'Travora Super Administrator',
      email: superAdminEmail,
      role: 'SUPER_ADMIN',
      organizationId: 'ALL',
      organizationName: 'Global (All Organizations)',
      status: 'Active',
      createdAt: '2026-01-01T00:00:00.000Z',
      permissions: [
        'Manage Fleet',
        'Manage Drivers',
        'Dispatch Trips',
        'Customer Directory',
        'Maintenance & Service',
        'Fuel & Financial Audits',
        'System Configuration',
      ],
    }),
    [superAdminEmail]
  );

  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([INITIAL_SUPER_ADMIN]);
  const [authenticatedAdmin, setAuthenticatedAdmin] = useState<{
    name: string;
    email: string;
    role: string;
  } | null>(null);

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem('travora_admin_auth');
      if (cached) setAuthenticatedAdmin(JSON.parse(cached));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const unsubAdmins = subscribeAdminUsers((data) => {
      if (data && data.length > 0) {
        const hasSuper = data.some(
          (a) => a.email.toLowerCase() === INITIAL_SUPER_ADMIN.email.toLowerCase()
        );
        setAdminUsers(hasSuper ? data : [INITIAL_SUPER_ADMIN, ...data]);
      }
    });
    const unsubOrgs = subscribeOrganizations((data) => {
      if (data.length > 0) setOrganizations(data);
    });
    return () => {
      unsubAdmins();
      unsubOrgs();
    };
  }, [INITIAL_SUPER_ADMIN]);

  const showToast = (title: string, detail: string) => {
    setToastMessage({ title, detail });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleAddAdminUser = async (newAdmin: AdminUser) => {
    setAdminUsers((prev) => [newAdmin, ...prev]);
    try {
      await addAdminUserToFirestore(newAdmin);
      showToast('Admin User Provisioned', `${newAdmin.name} (${newAdmin.role}) added`);
    } catch {
      showToast('Admin User Created', `${newAdmin.name} added to local state`);
    }
  };

  const handleDeleteAdminUser = async (adminId: string) => {
    setAdminUsers((prev) => prev.filter((a) => a.id !== adminId));
    try {
      await deleteAdminUserFromFirestore(adminId);
      showToast('Access Revoked', 'Administrator account removed');
    } catch {
      showToast('Access Revoked', 'Administrator account removed');
    }
  };

  const handleAddOrganization = async (newOrg: Organization) => {
    setOrganizations((prev) => [...prev, newOrg]);
    try {
      await addOrganizationToFirestore(newOrg);
      showToast('Organization Created', `${newOrg.name} (${newOrg.id}) synced to Firestore`);
    } catch {
      showToast('Organization Created', `${newOrg.name} (${newOrg.id}) added`);
    }
  };

  if (!authenticatedAdmin) {
    return (
      <AdminLogin
        superAdminEmail={superAdminEmail}
        superAdminPassword={superAdminPassword}
        adminUsers={adminUsers}
        onLoginSuccess={(admin) => setAuthenticatedAdmin(admin)}
        onBackToDashboard={() => router.push('/')}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        fleetCount={INITIAL_VEHICLES.length}
        driverCount={INITIAL_DRIVERS.length}
        organizationCount={organizations.length}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)]">
      <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-300">
            <ShieldTick className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                TRAVORA
              </span>
              <Badge color="purple" size="sm">
                ADMIN PORTAL
              </Badge>
              <Badge color="brand" size="sm">
                /admin
              </Badge>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Super Admin Management Console &amp; Role Access Control
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs sm:flex dark:border-slate-800 dark:bg-slate-800/60">
            <span className="font-semibold text-slate-900 dark:text-white">{authenticatedAdmin.name}</span>
            <span className="text-slate-500">({authenticatedAdmin.role})</span>
          </div>

          <Button
            color="destructive"
            size="sm"
            iconLeading={<LogOut01 className="h-4 w-4" />}
            onPress={() => {
              sessionStorage.removeItem('travora_admin_auth');
              setAuthenticatedAdmin(null);
            }}
          >
            Sign Out
          </Button>

          <Button
            color="secondary"
            size="sm"
            onPress={() => setIsDarkMode(!isDarkMode)}
            iconLeading={isDarkMode ? <Sun className="h-4 w-4" /> : <Moon01 className="h-4 w-4" />}
          >
            Theme
          </Button>

          <Button
            color="secondary"
            size="sm"
            iconLeading={<ArrowLeft className="h-4 w-4" />}
            onPress={() => router.push('/dashboard')}
          >
            Fleet Dashboard
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px] flex-1 p-8">
        <AdminView
          adminUsers={adminUsers}
          organizations={organizations}
          onAddAdminUser={handleAddAdminUser}
          onDeleteAdminUser={handleDeleteAdminUser}
          onAddOrganization={handleAddOrganization}
        />
      </main>

      {toastMessage && (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-xl bg-emerald-700 px-5 py-3.5 text-white shadow-xl">
          <CheckCircle className="h-5 w-5" />
          <div>
            <div className="text-xs font-bold">{toastMessage.title}</div>
            <div className="text-[11px] opacity-90">{toastMessage.detail}</div>
          </div>
          <button type="button" onClick={() => setToastMessage(null)} className="ml-2 opacity-80 hover:opacity-100">
            <XClose className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
