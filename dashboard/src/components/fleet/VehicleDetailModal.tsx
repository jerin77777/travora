'use client';

import React, { useState, useEffect } from 'react';
import type { Vehicle, VehicleStatus, Driver } from '@/types/fleet';
import { Truck01, Trash01, Edit02 } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Badge, type BadgeColor } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onUpdateStatus: (vehicleId: string, newStatus: VehicleStatus) => void;
  onReassignDriver: (vehicleId: string, driverId: string | null, driverName: string) => void;
  onDeleteVehicle: (vehicleId: string) => void;
  onEditVehicle?: (vehicle: Vehicle) => void;
  drivers: Driver[];
}

const statusColorMap: Record<VehicleStatus, BadgeColor> = {
  Active: 'success',
  'On Tour': 'blue',
  'In service': 'warning',
  Unavailable: 'error',
};

export function VehicleDetailModal({
  vehicle,
  onClose,
  onUpdateStatus,
  onReassignDriver,
  onDeleteVehicle,
  onEditVehicle,
  drivers,
}: VehicleDetailModalProps) {
  const [selectedDriverId, setSelectedDriverId] = useState<string>('');

  useEffect(() => {
    setSelectedDriverId(vehicle?.assignedDriverId || '');
  }, [vehicle]);

  if (!vehicle) return null;

  const statuses: VehicleStatus[] = ['Active', 'On Tour', 'In service', 'Unavailable'];

  return (
    <Modal
      isOpen={Boolean(vehicle)}
      onClose={onClose}
      title={`${vehicle.plate} — ${vehicle.make} ${vehicle.model}`}
      subtitle={`${vehicle.category} • ${vehicle.year} • ${vehicle.fuelType}`}
      icon={<Truck01 className="h-5 w-5" />}
      size="lg"
    >
      <div className="flex flex-col gap-5">
        {/* Summary Grid */}
        <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div>
            <div className="text-[11px] font-semibold text-slate-400">STATUS</div>
            <div className="mt-1">
              <Badge color={statusColorMap[vehicle.status]} size="sm" dot>
                {vehicle.status}
              </Badge>
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400">ODOMETER</div>
            <div className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
              {vehicle.odometer.toLocaleString('en-IN')} km
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400">HEALTH SCORE</div>
            <div className="mt-1 text-sm font-bold text-emerald-600">{vehicle.healthScore}%</div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400">INSURANCE EXPIRY</div>
            <div className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
              {vehicle.insuranceExpiry}
            </div>
          </div>
        </div>

        {/* Update Status */}
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
            Update Operational Status
          </label>
          <div className="flex flex-wrap gap-2">
            {statuses.map((s) => (
              <Button
                key={s}
                color={vehicle.status === s ? 'primary' : 'secondary'}
                size="sm"
                onPress={() => onUpdateStatus(vehicle.id, s)}
              >
                {s}
              </Button>
            ))}
          </div>
        </div>

        {/* Reassign Driver */}
        <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="flex-1">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Assigned Chauffeur
            </label>
            <select
              value={selectedDriverId}
              onChange={(e) => setSelectedDriverId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="">Unassigned</option>
              {drivers.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.status})
                </option>
              ))}
            </select>
          </div>
          <Button
            color="primary"
            size="md"
            onPress={() => {
              const drv = drivers.find((d) => d.id === selectedDriverId);
              onReassignDriver(vehicle.id, drv ? drv.id : null, drv ? drv.name : 'Unassigned');
            }}
          >
            Save Assignment
          </Button>
        </div>

        {/* Images Gallery */}
        {vehicle.images && vehicle.images.length > 0 && (
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Vehicle Media ({vehicle.images.length})
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {vehicle.images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${vehicle.plate} photo ${i + 1}`}
                  className="h-20 w-full rounded-lg border border-slate-200 object-cover dark:border-slate-700"
                />
              ))}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Button
              color="destructive"
              size="sm"
              iconLeading={<Trash01 className="h-4 w-4" />}
              onPress={() => {
                onDeleteVehicle(vehicle.id);
                onClose();
              }}
            >
              Delete Vehicle
            </Button>
            {onEditVehicle && (
              <Button
                color="secondary"
                size="sm"
                iconLeading={<Edit02 className="h-4 w-4" />}
                onPress={() => {
                  onClose();
                  onEditVehicle(vehicle);
                }}
              >
                Edit Details
              </Button>
            )}
          </div>
          <Button color="secondary" size="sm" onPress={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}
