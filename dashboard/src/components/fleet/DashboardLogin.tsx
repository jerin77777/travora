'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Checkbox } from 'react-aria-components';
import type { AdminUser } from '@/types/fleet';
import {
  Lock01,
  Mail01,
  Sun,
  Moon01,
  ShieldTick,
  Eye,
  EyeOff,
  Check,
} from '@untitledui/icons';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export interface AuthenticatedDashboardUser {
  id: string;
  name: string;
  email: string;
  role: string;
  organizationId: string;
  organizationName?: string;
}

interface DashboardLoginProps {
  adminUsers: AdminUser[];
  superAdminEmail: string;
  superAdminPassword: string;
  onLoginSuccess: (user: AuthenticatedDashboardUser) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function DashboardLogin({
  adminUsers,
  superAdminEmail,
  superAdminPassword,
  onLoginSuccess,
  isDarkMode,
  onToggleDarkMode,
}: DashboardLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();

    if (
      normalizedEmail === superAdminEmail.toLowerCase() &&
      password === superAdminPassword
    ) {
      const user: AuthenticatedDashboardUser = {
        id: 'admin-super-root',
        name: process.env.NEXT_PUBLIC_SUPERADMIN_NAME || 'Travora Super Administrator',
        email: superAdminEmail,
        role: 'SUPER_ADMIN',
        organizationId: 'org-travora-munich',
        organizationName: 'Travora Munich (HQ)',
      };
      if (keepSignedIn) {
        sessionStorage.setItem('travora_dashboard_auth', JSON.stringify(user));
      }
      onLoginSuccess(user);
      return;
    }

    const matched = adminUsers.find(
      (a) => a.email.toLowerCase() === normalizedEmail && a.status === 'Active'
    );

    if (
      matched &&
      (matched.password ? password === matched.password : password === superAdminPassword)
    ) {
      const resolvedOrgId =
        matched.organizationId && matched.organizationId !== 'ALL'
          ? matched.organizationId
          : 'org-travora-munich';

      const user: AuthenticatedDashboardUser = {
        id: matched.id,
        name: matched.name,
        email: matched.email,
        role: matched.role,
        organizationId: resolvedOrgId,
        organizationName: matched.organizationName || resolvedOrgId,
      };
      if (keepSignedIn) {
        sessionStorage.setItem('travora_dashboard_auth', JSON.stringify(user));
      }
      onLoginSuccess(user);
      return;
    }

    setError('Invalid email or password. Please check your credentials.');
  };

  return (
      <div className="grid min-h-screen w-full grid-cols-1 bg-white lg:grid-cols-2 dark:bg-slate-950">
        {/* Left Column: Clean Untitled UI Form */}
        <div className="relative flex flex-col justify-between px-6 py-8 sm:px-12">
          {/* Top-right Theme Toggle */}
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon01 className="h-4 w-4" />}
            </button>
          </div>

                {/* Centered Auth Container */}
                <div className="mx-auto flex w-full max-w-[360px] flex-col">
                  {/* Brand Header */}
                  <div className="mb-6 flex flex-col items-center text-center">
                    <img
                      src="/logo.png"
                      alt="Travora Fleet"
                      className="mb-5 h-9 object-contain dark:hidden"
                    />
                    <img
                      src="/logo-white.png"
                      alt="Travora Fleet"
                      className="mb-5 hidden h-9 object-contain dark:block"
                    />
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                      Welcome back
                    </h1>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Sign in to manage your fleet, trips, and running costs.
                    </p>
                  </div>

                  {/* Secondary Admin Portal / SSO Action */}
                  <Link
                    href="/admin"
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ShieldTick className="h-4 w-4 text-slate-500" />
                    Admin Console (/admin)
                  </Link>

                  {/* OR Divider */}
                  <div className="my-5 flex items-center gap-3">
                    <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      OR
                    </span>
                    <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  </div>

                  {/* Login Form */}
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <Input
                      label="Work email"
                      type="email"
                      placeholder="you@travora.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      iconLeading={<Mail01 className="h-4 w-4" />}
                      required
                    />

                    <Input
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      iconLeading={<Lock01 className="h-4 w-4" />}
                      iconTrailing={
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      }
                      error={error}
                      required
                    />

                    {/* Keep me signed in + Forgot password */}
                    <div className="flex items-center justify-between pt-0.5">
                      <Checkbox
                        isSelected={keepSignedIn}
                        onChange={setKeepSignedIn}
                        className="group flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
                      >
                        {({ isSelected }) => (
                          <>
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${isSelected
                                  ? 'border-emerald-700 bg-emerald-700 text-white'
                                  : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                                }`}
                            >
                              {isSelected && <Check className="h-3 w-3" />}
                            </span>
                            Keep me signed in
                          </>
                        )}
                      </Checkbox>

                      <Link
                        href="/admin"
                        className="text-xs font-semibold text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
                      >
                        Forgot password?
                      </Link>
                    </div>

                    <Button type="submit" color="primary" size="lg" className="mt-2 w-full">
                      Sign in
                    </Button>
                  </form>

                  <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
                    Need an account? Contact your fleet administrator
                  </p>
                </div>

                <div className="text-center text-[11px] text-slate-400">
                  &copy; {new Date().getFullYear()} Travora Fleet Intelligence
                </div>
            </div>

            {/* Right Column: Full-bleed Fleet Visual with Overlay */}
            <div className="relative hidden overflow-hidden bg-slate-900 lg:flex">
              <img
                src="/login-hero.jpg"
                alt="Travora Fleet Hub"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
              <div className="absolute right-10 bottom-10 left-10 max-w-lg text-white">
                <h2 className="text-2xl font-bold leading-snug tracking-tight">
                  Every vehicle, trip, and cost — one dashboard.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                  Travora keeps your fleet operations, maintenance, and spend in sync in real time.
                </p>
              </div>
            </div>
          </div>
          );
}
