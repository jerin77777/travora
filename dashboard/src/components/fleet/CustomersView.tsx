'use client';

import React, { useState, useMemo } from 'react';
import type { TripTour } from '@/types/fleet';
import { Phone01, SearchLg, Copy01, Check, Users01, Download01 } from '@untitledui/icons';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  TableCard,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { downloadCsvFile } from '@/utils/csvExport';

interface CustomersViewProps {
  tours: TripTour[];
  onNavigateToTrips?: () => void;
}

interface AggregatedCustomer {
  id: string;
  name: string;
  phone: string;
  tours: {
    tripCode: string;
    title: string;
    status: TripTour['status'];
    vehiclePlate: string;
    driverName: string;
    pickupLocation: string;
    dropoffLocation: string;
  }[];
  activeTourCount: number;
}

export function CustomersView({ tours, onNavigateToTrips }: CustomersViewProps) {
  const [search, setSearch] = useState('');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const customers = useMemo<AggregatedCustomer[]>(() => {
    const map = new Map<string, AggregatedCustomer>();
    tours.forEach((tour) => {
      const list =
        tour.customers && tour.customers.length > 0
          ? tour.customers
          : [{ name: tour.guestName, phone: 'N/A' }];

      list.forEach((c) => {
        const key = `${c.name.toLowerCase()}-${c.phone}`;
        const existing = map.get(key);
        const tourEntry = {
          tripCode: tour.tripCode,
          title: tour.title,
          status: tour.status,
          vehiclePlate: tour.vehiclePlate,
          driverName: tour.driverName,
          pickupLocation: tour.pickupLocation,
          dropoffLocation: tour.dropoffLocation,
        };
        if (existing) {
          existing.tours.push(tourEntry);
          if (tour.status === 'In Progress' || tour.status === 'Scheduled') {
            existing.activeTourCount += 1;
          }
        } else {
          map.set(key, {
            id: key,
            name: c.name,
            phone: c.phone,
            tours: [tourEntry],
            activeTourCount:
              tour.status === 'In Progress' || tour.status === 'Scheduled' ? 1 : 0,
          });
        }
      });
    });
    return Array.from(map.values());
  }, [tours]);

  const filtered = useMemo(() => {
    if (!search.trim()) return customers;
    const q = search.toLowerCase();
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.tours.some((t) => t.tripCode.toLowerCase().includes(q) || t.title.toLowerCase().includes(q))
    );
  }, [customers, search]);

  const handleCopy = (phone: string) => {
    navigator.clipboard?.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  const handleExport = () => {
    const headers = ['"Name"', '"Phone"', '"Total Tours"', '"Active Tours"', '"Latest Trip"'];
    const rows = filtered.map((c) =>
      [
        `"${c.name}"`,
        `"${c.phone}"`,
        c.tours.length,
        c.activeTourCount,
        `"${c.tours[0]?.tripCode || ''}"`,
      ].join(',')
    );
    downloadCsvFile([headers.join(','), ...rows].join('\r\n'), 'travora_customers_directory.csv');
  };

  return (
    <div className="flex flex-col gap-5">
      <TableCard
        title="Customers & Passenger Directory"
        badge={
          <Badge color="brand" size="sm" icon={<Users01 className="h-3 w-3" />}>
            {filtered.length} passengers
          </Badge>
        }
        subtitle="Aggregated passenger contact numbers and assigned trip itineraries"
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex w-60 items-center">
              <SearchLg className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search customer or trip..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <Button color="secondary" size="sm" iconLeading={<Download01 className="h-3.5 w-3.5" />} onPress={handleExport}>
              Export CSV
            </Button>
            {onNavigateToTrips && (
              <Button color="primary" size="sm" onPress={onNavigateToTrips}>
                View Trips
              </Button>
            )}
          </div>
        }
      >
        {filtered.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No customers found"
              description="Customer contacts are automatically populated from scheduled tours."
            />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Passenger Name</TableHead>
                <TableHead>Contact Number</TableHead>
                <TableHead>Trips</TableHead>
                <TableHead>Latest Itinerary</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => {
                const latest = c.tours[0];
                return (
                  <TableRow key={c.id}>
                    <TableCell className="font-semibold text-slate-900 dark:text-white">
                      {c.name}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Phone01 className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="font-mono text-xs">{c.phone}</span>
                        {c.phone !== 'N/A' && (
                          <button
                            type="button"
                            onClick={() => handleCopy(c.phone)}
                            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 cursor-pointer"
                            title="Copy phone"
                          >
                            {copiedPhone === c.phone ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                            ) : (
                              <Copy01 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge color="gray" size="sm">
                        {c.tours.length} {c.tours.length === 1 ? 'trip' : 'trips'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {latest && (
                        <div>
                          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                            {latest.tripCode} • {latest.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {latest.pickupLocation} → {latest.dropoffLocation}
                          </div>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge color={c.activeTourCount > 0 ? 'blue' : 'success'} size="sm" dot>
                        {c.activeTourCount > 0 ? `${c.activeTourCount} Active` : 'Completed'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </TableCard>
    </div>
  );
}
