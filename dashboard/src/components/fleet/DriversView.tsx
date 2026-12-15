'use client';

import React, { useState, useMemo } from 'react';
import type { Driver, Vehicle, DriverIdDocument } from '@/types/fleet';
import { UserPlus01, SearchLg, File02, Eye, RefreshCw01, Edit02, Trash01, Download01 } from '@untitledui/icons';
import { Button } from '@/components/ui/Button';
import { Badge, type BadgeColor } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';

interface DriversViewProps {
  drivers: Driver[];
  vehicles: Vehicle[];
  onOpenAddDriverModal: () => void;
  onEditDriver: (driver: Driver) => void;
  onDeleteDriver: (driverId: string) => void;
}

const driverStatusColor: Record<Driver['status'], BadgeColor> = {
  Available: 'success',
  'On Tour': 'blue',
  'Off Duty': 'gray',
  'On Leave': 'warning',
};

export function DriversView({
  drivers,
  vehicles,
  onOpenAddDriverModal,
  onEditDriver,
  onDeleteDriver,
}: DriversViewProps) {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewingDoc, setViewingDoc] = useState<DriverIdDocument | null>(null);
  const [driverToDelete, setDriverToDelete] = useState<Driver | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    drivers.forEach((d) => d.licenseCategory && set.add(d.licenseCategory));
    return Array.from(set).sort();
  }, [drivers]);

  const filteredDrivers = useMemo(() => {
    return drivers.filter((d) => {
      if (statusFilter !== 'All' && d.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && d.licenseCategory !== categoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const hit =
          d.name.toLowerCase().includes(q) ||
          d.licenseNumber.toLowerCase().includes(q) ||
          d.phone.toLowerCase().includes(q) ||
          d.email.toLowerCase().includes(q) ||
          (d.driverIdNumber && d.driverIdNumber.toLowerCase().includes(q)) ||
          (d.assignedVehiclePlate && d.assignedVehiclePlate.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [drivers, statusFilter, categoryFilter, searchQuery]);

  return (
    <div className="flex flex-col gap-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex w-64 items-center">
            <SearchLg className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search name, license, plate..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="On Tour">On Tour</option>
            <option value="Off Duty">Off Duty</option>
            <option value="On Leave">On Leave</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="All">All Licenses</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {(statusFilter !== 'All' || categoryFilter !== 'All' || searchQuery) && (
            <Button
              color="tertiary"
              size="sm"
              iconLeading={<RefreshCw01 className="h-3.5 w-3.5" />}
              onPress={() => {
                setStatusFilter('All');
                setCategoryFilter('All');
                setSearchQuery('');
              }}
            >
              Reset
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/downloads/travora-driver-app.apk"
            download="Travora-Driver-App.apk"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Download01 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            Download App
          </a>
          <Button
            color="primary"
            size="md"
            iconLeading={<UserPlus01 className="h-4 w-4" />}
            onPress={onOpenAddDriverModal}
          >
            Onboard Driver
          </Button>
        </div>
      </div>

      {/* Driver Cards Grid */}
      {filteredDrivers.length === 0 ? (
        <EmptyState
          title="No drivers found"
          description="No chauffeurs match your current filters."
          action={
            <Button color="primary" size="sm" onPress={onOpenAddDriverModal}>
              Onboard New Driver
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredDrivers.map((d) => {
            const assignedVeh = vehicles.find((v) => v.plate === d.assignedVehiclePlate);
            return (
              <div
                key={d.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={d.profileImage}
                        initials={d.initials}
                        bgColor={d.avatarBg}
                        size="lg"
                        status={d.status === 'Available' || d.status === 'On Tour' ? 'online' : 'offline'}
                      />
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{d.name}</h3>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {d.driverIdNumber || d.id} • {d.licenseCategory}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge color={driverStatusColor[d.status]} size="sm" dot>
                        {d.status}
                      </Badge>
                      <button
                        type="button"
                        onClick={() => onEditDriver(d)}
                        title="Edit driver"
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-400 cursor-pointer"
                      >
                        <Edit02 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDriverToDelete(d)}
                        title="Delete driver"
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 cursor-pointer"
                      >
                        <Trash01 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/50">
                    <div>
                      <span className="text-slate-400">Phone (Login)</span>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">{d.phone}</div>
                      <div className="mt-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                        {d.password ? 'Login password configured' : 'No login password set'}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-400">Assigned Vehicle</span>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {d.assignedVehiclePlate || 'Unassigned'}
                        {assignedVeh ? ` (${assignedVeh.make})` : ''}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-400">Rating</span>
                      <div className="font-semibold text-amber-600">★ {d.rating.toFixed(1)}</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Completed Tours</span>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">{d.completedTours}</div>
                    </div>
                  </div>
                </div>

                {/* Documents */}
                {d.documents && d.documents.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Verified Documents ({d.documents.length})
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {d.documents.map((docItem) => (
                        <button
                          key={docItem.id}
                          type="button"
                          onClick={() => setViewingDoc(docItem)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                        >
                          <File02 className="h-3 w-3 text-emerald-600" />
                          {docItem.title}
                          <Eye className="h-3 w-3 text-slate-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Document Viewer Modal */}
      <Modal
        isOpen={Boolean(viewingDoc)}
        onClose={() => setViewingDoc(null)}
        title={viewingDoc?.title || 'Driver Document'}
        subtitle={viewingDoc?.fileName}
        size="lg"
      >
        {viewingDoc && (
          <div className="flex flex-col gap-3">
            {viewingDoc.fileDataUrl?.startsWith('data:image') ? (
              <img
                src={viewingDoc.fileDataUrl}
                alt={viewingDoc.title}
                className="max-h-[60vh] w-full rounded-xl object-contain"
              />
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300">
                Document stored: <strong>{viewingDoc.fileName}</strong>
                {viewingDoc.r2Url && (
                  <div className="mt-2">
                    <a
                      href={viewingDoc.r2Url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-600 underline"
                    >
                      Open Cloudflare R2 URL
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Delete Driver Confirmation Modal */}
      <Modal
        isOpen={Boolean(driverToDelete)}
        onClose={() => setDriverToDelete(null)}
        title="Delete Driver"
        subtitle={driverToDelete ? `${driverToDelete.name} • ${driverToDelete.driverIdNumber || driverToDelete.id}` : ''}
        icon={<Trash01 className="h-5 w-5 text-rose-600" />}
        size="sm"
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Are you sure you want to remove{' '}
          <strong className="text-slate-900 dark:text-white">{driverToDelete?.name}</strong> from the
          driver roster? This also deletes their profile from Firestore.
        </p>
        <div className="mt-5 flex justify-end gap-2.5">
          <Button color="secondary" onPress={() => setDriverToDelete(null)}>
            Cancel
          </Button>
          <Button
            color="destructive"
            onPress={() => {
              if (driverToDelete) {
                onDeleteDriver(driverToDelete.id);
                setDriverToDelete(null);
              }
            }}
          >
            Delete Driver
          </Button>
        </div>
      </Modal>
    </div>
  );
}
