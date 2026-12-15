'use client';

import React, { useState } from 'react';
import type { FuelLog } from '@/types/fleet';
import { CurrencyRupee, TrendDown01, CheckCircle, XClose, Eye, File02 } from '@untitledui/icons';
import { Fuel } from 'lucide-react';
import { MetricCard } from '@/components/ui/MetricCard';
import { Badge, type BadgeColor } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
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
  onUpdateFuelStatus?: (fuelLogId: string, status: 'Approved' | 'Rejected') => void;
}

const fuelStatusColor: Record<string, BadgeColor> = {
  Approved: 'success',
  Rejected: 'error',
  'Pending Approval': 'warning',
};

export function FuelCostsView({ fuelLogs, onUpdateFuelStatus }: FuelCostsViewProps) {
  const [viewingBill, setViewingBill] = useState<FuelLog | null>(null);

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
        subtitle="Audit fuel station receipts, odometer readings, and approve driver bills"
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
                <TableHead>Volume</TableHead>
                <TableHead>Odometer</TableHead>
                <TableHead>Total Cost</TableHead>
                <TableHead>Bill</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fuelLogs.map((f) => {
                const status = f.status || 'Approved';
                return (
                  <TableRow key={f.id}>
                    <TableCell className="text-xs">{f.date}</TableCell>
                    <TableCell className="font-bold text-slate-900 dark:text-white">{f.vehiclePlate}</TableCell>
                    <TableCell>{f.driverName}</TableCell>
                    <TableCell className="font-mono text-xs">{f.litres.toFixed(1)} L</TableCell>
                    <TableCell className="font-mono text-xs">{f.odometer.toLocaleString('en-IN')} km</TableCell>
                    <TableCell className="font-semibold text-emerald-700 dark:text-emerald-400">
                      ₹{f.totalCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>
                      {f.billFileName || f.billDataUrl ? (
                        <button
                          type="button"
                          onClick={() => setViewingBill(f)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                        >
                          <File02 className="h-3.5 w-3.5 text-emerald-600" />
                          View Bill
                          <Eye className="h-3 w-3 text-slate-400" />
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge color={fuelStatusColor[status] || 'gray'} size="sm" dot>
                        {status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {onUpdateFuelStatus && status !== 'Approved' ? (
                        <div className="flex items-center gap-1.5">
                          <Button
                            color="primary"
                            size="sm"
                            iconLeading={<CheckCircle className="h-3.5 w-3.5" />}
                            onPress={() => onUpdateFuelStatus(f.id, 'Approved')}
                          >
                            Approve
                          </Button>
                          {status !== 'Rejected' && (
                            <Button
                              color="secondary"
                              size="sm"
                              iconLeading={<XClose className="h-3.5 w-3.5" />}
                              onPress={() => onUpdateFuelStatus(f.id, 'Rejected')}
                            >
                              Reject
                            </Button>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          {status === 'Approved' ? 'Verified' : status}
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </TableCard>

      <Modal
        isOpen={Boolean(viewingBill)}
        onClose={() => setViewingBill(null)}
        title={`Fuel Bill — ${viewingBill?.driverName || ''}`}
        subtitle={`${viewingBill?.vehiclePlate || ''} • ${viewingBill?.date || ''} • ₹${viewingBill?.totalCost?.toFixed(2) || '0.00'}`}
        size="lg"
      >
        <div className="flex flex-col gap-4">
          {viewingBill?.billDataUrl ? (
            viewingBill.billDataUrl.startsWith('data:application/pdf') ? (
              <iframe
                src={viewingBill.billDataUrl}
                title={viewingBill.billFileName || 'Fuel Bill PDF'}
                className="h-[460px] w-full rounded-xl border border-slate-200 dark:border-slate-800"
              />
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
                <img
                  src={viewingBill.billDataUrl}
                  alt={viewingBill.billFileName || 'Fuel Bill'}
                  className="max-h-[460px] w-full object-contain"
                />
              </div>
            )
          ) : (
            <p className="text-sm text-slate-500">
              Attached file: <span className="font-semibold">{viewingBill?.billFileName}</span> (preview unavailable).
            </p>
          )}
          <div className="flex justify-end gap-2">
            {onUpdateFuelStatus && viewingBill && viewingBill.status !== 'Approved' && (
              <Button
                color="primary"
                iconLeading={<CheckCircle className="h-4 w-4" />}
                onPress={() => {
                  onUpdateFuelStatus(viewingBill.id, 'Approved');
                  setViewingBill(null);
                }}
              >
                Approve Bill
              </Button>
            )}
            <Button color="secondary" onPress={() => setViewingBill(null)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
