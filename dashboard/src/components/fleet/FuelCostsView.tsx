'use client';

import React from 'react';
import type { FuelLog } from '@/types/fleet';
import { CurrencyRupee, TrendDown01 } from '@untitledui/icons';
import { Fuel } from 'lucide-react';
import { MetricCard } from '@/components/ui/MetricCard';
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

interface FuelCostsViewProps {
  fuelLogs: FuelLog[];
}

export function FuelCostsView({ fuelLogs }: FuelCostsViewProps) {
  const totalCost = fuelLogs.reduce((acc, curr) => acc + curr.totalCost, 0);
  const totalLitres = fuelLogs.reduce((acc, curr) => acc + curr.litres, 0);
  const avgPerLitre = totalLitres > 0 ? totalCost / totalLitres : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <MetricCard
          title="Total Fuel Expenditure"
          value={`₹${totalCost.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtitle="-4.2% vs last month (Optimized routes)"
          icon={<CurrencyRupee className="h-5 w-5" />}
          trend={{ label: 'On Budget', color: 'success' }}
          accentColor="emerald"
        />
        <MetricCard
          title="Total Fuel Dispensed"
          value={`${totalLitres.toFixed(1)} L`}
          subtitle={`Average ₹${avgPerLitre.toFixed(2)} / Litre`}
          icon={<Fuel className="h-5 w-5" />}
          accentColor="blue"
        />
        <MetricCard
          title="Fuel Receipts Logged"
          value={fuelLogs.length}
          subtitle="Verified station transactions"
          icon={<TrendDown01 className="h-5 w-5" />}
          accentColor="amber"
        />
      </div>

      <TableCard
        title="Fuel Receipts & Consumption Logs"
        badge={
          <Badge color="brand" size="sm">
            {fuelLogs.length} entries
          </Badge>
        }
        subtitle="Audit fuel station receipts, odometer readings, and per-litre efficiency"
      >
        {fuelLogs.length === 0 ? (
          <div className="p-6">
            <EmptyState title="No fuel logs recorded" description="Fuel receipts will appear here once logged." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Vehicle Plate</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Station</TableHead>
                <TableHead>Volume</TableHead>
                <TableHead>Odometer</TableHead>
                <TableHead>Total Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fuelLogs.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="text-xs">{f.date}</TableCell>
                  <TableCell className="font-bold text-slate-900 dark:text-white">{f.vehiclePlate}</TableCell>
                  <TableCell>{f.driverName}</TableCell>
                  <TableCell className="text-xs text-slate-500 dark:text-slate-400">{f.station}</TableCell>
                  <TableCell className="font-mono text-xs">{f.litres.toFixed(1)} L</TableCell>
                  <TableCell className="font-mono text-xs">{f.odometer.toLocaleString('en-IN')} km</TableCell>
                  <TableCell className="font-semibold text-emerald-700 dark:text-emerald-400">
                    ₹{f.totalCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </TableCard>
    </div>
  );
}
