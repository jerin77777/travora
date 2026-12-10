'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Checkbox } from 'react-aria-components';
import {
  Check,
  Eye,
  EyeOff,
  LinkExternal01,
  Lock01,
  LogOut01,
  Moon01,
  Phone01,
  Sun,
} from '@untitledui/icons';
import type { Driver, TripTour } from '@/types/fleet';
import { INITIAL_DRIVERS, INITIAL_TOURS } from '@/data/mockData';
import { subscribeDrivers, subscribeTours } from '@/services/firebase';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';

const DRIVER_AUTH_STORAGE_KEY = 'travora_driver_auth';

function normalizePhone(phone: string): string {
  return phone.replace(/[\s\-()]/g, '').trim();
}

export function DriverLogin() {
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [tours, setTours] = useState<TripTour[]>(INITIAL_TOURS);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [error, setError] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [authenticatedDriver, setAuthenticatedDriver] = useState<Driver | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(DRIVER_AUTH_STORAGE_KEY);
      if (cached) {
        setAuthenticatedDriver(JSON.parse(cached) as Driver);
      }
    } catch {
      // ignore invalid session cache
    }
    setAuthChecked(true);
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
    const unsubDrivers = subscribeDrivers((liveDrivers) => {
      if (liveDrivers.length > 0) {
        const liveIds = new Set(liveDrivers.map((d) => d.id));
        const fallback = INITIAL_DRIVERS.filter((d) => !liveIds.has(d.id));
        setDrivers([...liveDrivers, ...fallback]);
      }
    });

    const unsubTours = subscribeTours((liveTours) => {
      if (liveTours.length > 0) {
        setTours(liveTours);
      }
    });

    return () => {
      unsubDrivers();
      unsubTours();
    };
  }, []);

  const driverTours = useMemo(() => {
    if (!authenticatedDriver) return [];
    return tours.filter(
      (t) =>
        t.driverName.toLowerCase() === authenticatedDriver.name.toLowerCase() ||
        (authenticatedDriver.assignedVehiclePlate &&
          t.vehiclePlate === authenticatedDriver.assignedVehiclePlate)
    );
  }, [authenticatedDriver, tours]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const normalizedInputPhone = normalizePhone(phone);
    if (!normalizedInputPhone || !password) {
      setError('Please enter your phone number and password.');
      return;
    }

    const matched = drivers.find(
      (d) => normalizePhone(d.phone) === normalizedInputPhone
    );

    if (!matched || !matched.password || matched.password !== password) {
      setError('Invalid phone number or password. Please check your credentials.');
      return;
    }

    if (keepSignedIn) {
      sessionStorage.setItem(DRIVER_AUTH_STORAGE_KEY, JSON.stringify(matched));
    }
    setAuthenticatedDriver(matched);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(DRIVER_AUTH_STORAGE_KEY);
    setAuthenticatedDriver(null);
    setPassword('');
    setError('');
  };

  if (!authChecked) {
    return null;
  }

  if (authenticatedDriver) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-4">
              <Avatar
                src={authenticatedDriver.profileImage}
                initials={authenticatedDriver.initials}
                bgColor={authenticatedDriver.avatarBg}
                size="lg"
                status="online"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold text-slate-900 dark:text-white">
                    {authenticatedDriver.name}
                  </h1>
                  <Badge color="success" size="sm" dot>
                    {authenticatedDriver.status}
                  </Badge>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {authenticatedDriver.driverIdNumber || authenticatedDriver.id} •{' '}
                  {authenticatedDriver.phone} • Vehicle:{' '}
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {authenticatedDriver.assignedVehiclePlate || 'Unassigned'}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsDarkMode((prev) => !prev)}
                aria-label="Toggle dark mode"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon01 className="h-4 w-4" />}
              </button>
              <a
                href="/driver-app/index.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                Open Driver App <LinkExternal01 className="h-3.5 w-3.5" />
              </a>
              <Button
                color="secondary"
                size="sm"
                iconLeading={<LogOut01 className="h-4 w-4" />}
                onPress={handleLogout}
              >
                Sign out
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Assigned Tours ({driverTours.length})
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Active and scheduled dispatches for your account.
            </p>

            {driverTours.length === 0 ? (
              <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
                No tours assigned yet.
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {driverTours.map((tour) => (
                  <div
                    key={tour.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        {tour.tripCode}
                      </span>
                      <Badge color={tour.status === 'In Progress' ? 'blue' : 'gray'} size="sm">
                        {tour.status}
                      </Badge>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                      {tour.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {tour.pickupLocation} → {tour.dropoffLocation}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {tour.startTime} • {tour.passengerCount} passengers • {tour.vehiclePlate}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-white lg:grid-cols-2 dark:bg-slate-950">
      <div className="relative flex flex-col justify-between px-6 py-8 sm:px-12">
        <div className="flex items-center justify-end gap-2">
          <Link
            href="/dashboard"
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            Fleet Admin Login
          </Link>
          <button
            type="button"
            onClick={() => setIsDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
          >
            {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon01 className="h-4 w-4" />}
          </button>
        </div>

        <div className="mx-auto flex w-full max-w-[360px] flex-col">
          <div className="mb-6 flex flex-col items-center text-center">
            <img
              src="/logo.png"
              alt="Travora Driver"
              className="mb-5 h-9 object-contain dark:hidden"
            />
            <img
              src="/logo-white.png"
              alt="Travora Driver"
              className="mb-5 hidden h-9 object-contain dark:block"
            />
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Driver Sign In
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Sign in with your registered phone number and password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Phone number"
              type="tel"
              placeholder="+49 171 4920192"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              iconLeading={<Phone01 className="h-4 w-4" />}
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
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
              error={error}
              required
            />

            <div className="flex items-center justify-between pt-0.5">
              <Checkbox
                isSelected={keepSignedIn}
                onChange={setKeepSignedIn}
                className="group flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {({ isSelected }) => (
                  <>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                        isSelected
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

              <button
                type="button"
                onClick={() =>
                  setError('Please contact your fleet dispatcher to reset your driver password.')
                }
                className="text-xs font-semibold text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" color="primary" size="lg" className="mt-2 w-full">
              Sign in as Driver
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Fleet manager?{' '}
            <Link
              href="/dashboard"
              className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Sign in to Dashboard
            </Link>
          </p>
        </div>

        <div className="text-center text-[11px] text-slate-400">
          &copy; {new Date().getFullYear()} Travora Fleet Intelligence
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-slate-900 lg:flex">
        <img
          src="/login-hero.jpg"
          alt="Travora Driver Portal"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
        <div className="absolute right-10 bottom-10 left-10 max-w-lg text-white">
          <h2 className="text-2xl font-bold leading-snug tracking-tight">
            Your assigned tours, vehicle status, and dispatch updates.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
            Sign in with your phone number to view your schedule and launch the Travora Driver App.
          </p>
        </div>
      </div>
    </div>
  );
}
