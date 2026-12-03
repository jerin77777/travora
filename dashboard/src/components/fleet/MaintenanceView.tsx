'use client';

import React from 'react';
import type { MaintenanceItem, Vehicle } from '@/types/fleet';
import { Tool02 } from '@untitledui/icons';
import { Badge, type BadgeColor } from '@/components/ui/Badge';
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

interface MaintenanceViewProps {
  maintenance: MaintenanceItem[];
  vehicles: Vehicle[];
}

const statusColor: Record<MaintenanceItem['status'], BadgeColor> = {
  Scheduled: 'blue',
  'In Progress': 'warning',
  Completed: 'success',
};

export function MaintenanceView({ maintenance, vehicles }: MaintenanceViewProps) {
  const vehicleMap = new Map(vehicles.map((v) => [v.plate, `${v.make} ${v.model}`]));

  return (
    <div className="flex flex-col gap-5">
      <TableCard
        title="Fleet Maintenance & Inspection Register"
        badge={
          <Badge color="warning" size="sm" icon={<Tool02 className="h-3 w-3" />}>
            {maintenance.length} work orders
          </Badge>
        }
        subtitle="Preventative maintenance, statutory safety compliance, and garage work orders"
      >
        {maintenance.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No maintenance orders"
              description="All vehicles are up to date with preventative service."
            />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle</TableHead>
                <TableHead>Service Type</TableHead>
                <TableHead>Workshop / Provider</TableHead>
                <TableHead>Scheduled Date</TableHead>
                <TableHead>Odometer</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {maintenance.map((m) => (
                <TableRow key={m.id}>
                  <TableCell>
                    <div className="font-bold text-slate-900 dark:text-white">{m.vehiclePlate}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {vehicleMap.get(m.vehiclePlate) || 'Fleet Unit'}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-slate-800 dark:text-slate-200">
                    {m.serviceType}
                  </TableCell>
                  <TableCell className="text-xs text-slate-600 dark:text-slate-300">{m.provider}</TableCell>
                  <TableCell className="text-xs">{m.scheduledDate}</TableCell>
                  <TableCell className="font-mono text-xs">{m.odometerAtService.toLocaleString('en-IN')} km</TableCell>
                  <TableCell className="font-semibold text-slate-900 dark:text-white">
                    ₹{m.cost.toLocaleString('en-IN')}
                  </TableCell>
                  <TableCell>
                    <Badge color={statusColor[m.status]} size="sm" dot>
                      {m.status}
                    </Badge>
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
