'use client';

import React, { useState } from 'react';
import type { AdminUser } from '@/types/fleet';
import { ShieldTick, Lock01, ArrowLeft, Sun, Moon01 } from '@untitledui/icons';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface AdminLoginProps {
  superAdminEmail: string;
  superAdminPassword: string;
  adminUsers: AdminUser[];
  onLoginSuccess: (admin: { name: string; email: string; role: string }) => void;
  onBackToDashboard: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  fleetCount: number;
  driverCount: number;
  organizationCount: number;
}

export function AdminLogin({
  superAdminEmail,
  superAdminPassword,
  adminUsers,
  onLoginSuccess,
  onBackToDashboard,
  isDarkMode,
  onToggleDarkMode,
  fleetCount,
  driverCount,
  organizationCount,
}: AdminLoginProps) {
  const [email, setEmail] = useState(superAdminEmail);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail === superAdminEmail.toLowerCase() && password === superAdminPassword) {
      const adminObj = {
        name: process.env.NEXT_PUBLIC_SUPERADMIN_NAME || 'Travora Super Administrator',
        email: superAdminEmail,
        role: 'SUPER_ADMIN',
      };
      sessionStorage.setItem('travora_admin_auth', JSON.stringify(adminObj));
      onLoginSuccess(adminObj);
      return;
    }

    const matchedAdmin = adminUsers.find(
      (a) => a.email.toLowerCase() === normalizedEmail && a.status === 'Active'
    );
    if (
      matchedAdmin &&
      (matchedAdmin.password ? password === matchedAdmin.password : password === superAdminPassword)
    ) {
      const adminObj = {
        name: matchedAdmin.name,
        email: matchedAdmin.email,
        role: matchedAdmin.role,
      };
      sessionStorage.setItem('travora_admin_auth', JSON.stringify(adminObj));
      onLoginSuccess(adminObj);
      return;
    }

    setError('Invalid administrator credentials.');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950">
      <div className="absolute top-6 right-6 flex items-center gap-2">
        <Button color="secondary" size="sm" onPress={onToggleDarkMode} iconLeading={isDarkMode ? <Sun className="h-4 w-4" /> : <Moon01 className="h-4 w-4" />}>
          Theme
        </Button>
        <Button color="secondary" size="sm" onPress={onBackToDashboard} iconLeading={<ArrowLeft className="h-4 w-4" />}>
          Back to Dashboard
        </Button>
      </div>

      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-300">
            <ShieldTick className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">Travora Admin Portal</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Role Access Control • {organizationCount} Orgs • {fleetCount} Vehicles • {driverCount} Drivers
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Administrator Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Security Passphrase"
            type="password"
            placeholder="Enter admin passphrase"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            iconLeading={<Lock01 className="h-4 w-4" />}
            error={error}
            required
          />
          <Button type="submit" color="primary" size="lg" className="mt-2 w-full">
            Authenticate & Enter Console
          </Button>
        </form>
      </div>
    </div>
  );
}
