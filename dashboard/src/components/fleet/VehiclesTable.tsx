'use client';

import React, { useState, useMemo } from 'react';
import type { Vehicle, VehicleStatus } from '@/types/fleet';
import {
  Download01,
  Plus,
  ChevronRight,
  ChevronLeft,
  FilterLines,
  SearchLg,
  RefreshCw01,
  Edit02,
  Trash01,
} from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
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
import { Tabs } from '@/components/ui/Tabs';
import { EmptyState } from '@/components/ui/EmptyState';

interface VehiclesTableProps {
  vehicles: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
  onEditVehicle: (vehicle: Vehicle) => void;
  onDeleteVehicle: (vehicleId: string) => void;
  onOpenAddModal: () => void;
  onExportCsv: () => void;
}

const statusColorMap: Record<VehicleStatus, BadgeColor> = {
  Active: 'success',
  'On Tour': 'blue',
  'In service': 'warning',
  Unavailable: 'error',
};

export function VehiclesTable({
  vehicles,
  onSelectVehicle,
  onEditVehicle,
  onDeleteVehicle,
  onOpenAddModal,
  onExportCsv,
}: VehiclesTableProps) {
  const [vehicleToDelete, setVehicleToDelete] = useState<Vehicle | null>(null);
  const [statusFilter, setStatusFilter] = useState<'All' | VehicleStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [fuelFilter, setFuelFilter] = useState<string>('All');
  const [driverFilter, setDriverFilter] = useState<'All' | 'Assigned' | 'Unassigned'>('All');
  const [tableSearch, setTableSearch] = useState<string>('');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  const categories = useMemo(() => {
    const set = new Set<string>();
    vehicles.forEach((v) => v.category && set.add(v.category));
    return Array.from(set).sort();
  }, [vehicles]);

  const fuelTypes = useMemo(() => {
    const set = new Set<string>();
    vehicles.forEach((v) => v.fuelType && set.add(v.fuelType));
    return Array.from(set).sort();
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      if (statusFilter !== 'All' && v.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && v.category !== categoryFilter) return false;
      if (fuelFilter !== 'All' && v.fuelType !== fuelFilter) return false;
      if (driverFilter === 'Assigned' && !v.assignedDriverId) return false;
      if (driverFilter === 'Unassigned' && v.assignedDriverId) return false;
      if (tableSearch.trim()) {
        const q = tableSearch.toLowerCase();
        const hit =
          v.plate.toLowerCase().includes(q) ||
          v.make.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q) ||
          v.category.toLowerCase().includes(q) ||
          v.assignedDriverName.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [vehicles, statusFilter, categoryFilter, fuelFilter, driverFilter, tableSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredVehicles.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedVehicles = filteredVehicles.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const activeFiltersCount = [
    statusFilter !== 'All',
    categoryFilter !== 'All',
    fuelFilter !== 'All',
    driverFilter !== 'All',
    tableSearch.trim() !== '',
  ].filter(Boolean).length;

  const resetFilters = () => {
    setStatusFilter('All');
    setCategoryFilter('All');
    setFuelFilter('All');
    setDriverFilter('All');
    setTableSearch('');
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Status Tabs + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          selectedKey={statusFilter}
          onSelectionChange={(key) => {
            setStatusFilter(key as 'All' | VehicleStatus);
            setCurrentPage(1);
          }}
          items={[
            { id: 'All', label: 'All Vehicles', badge: vehicles.length },
            { id: 'Active', label: 'Active', badge: vehicles.filter((v) => v.status === 'Active').length },
            { id: 'On Tour', label: 'On Tour', badge: vehicles.filter((v) => v.status === 'On Tour').length },
            { id: 'In service', label: 'In Service', badge: vehicles.filter((v) => v.status === 'In service').length },
            { id: 'Unavailable', label: 'Unavailable', badge: vehicles.filter((v) => v.status === 'Unavailable').length },
          ]}
        />

        <div className="flex items-center gap-2.5">
          <Button
            color="secondary"
            size="md"
            iconLeading={<FilterLines className="h-4 w-4" />}
            onPress={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
          >
            Filters {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}
          </Button>
          <Button
            color="secondary"
            size="md"
            iconLeading={<Download01 className="h-4 w-4" />}
            onPress={onExportCsv}
          >
            Export CSV
          </Button>
          <Button
            color="primary"
            size="md"
            iconLeading={<Plus className="h-4 w-4" />}
            onPress={onOpenAddModal}
          >
            Add Vehicle
          </Button>
        </div>
      </div>

      {/* Expandable Filter Panel */}
      {isFilterPanelOpen && (
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="relative flex items-center">
            <SearchLg className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Filter plate, model, driver..."
              value={tableSearch}
              onChange={(e) => {
                setTableSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={fuelFilter}
            onChange={(e) => {
              setFuelFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="All">All Fuel Types</option>
            {fuelTypes.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            <select
              value={driverFilter}
              onChange={(e) => {
                setDriverFilter(e.target.value as 'All' | 'Assigned' | 'Unassigned');
                setCurrentPage(1);
              }}
              className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="All">All Drivers</option>
              <option value="Assigned">Assigned Only</option>
              <option value="Unassigned">Unassigned Only</option>
            </select>
            {activeFiltersCount > 0 && (
              <Button color="tertiary" size="sm" iconLeading={<RefreshCw01 className="h-3.5 w-3.5" />} onPress={resetFilters}>
                Reset
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Vehicles Table Card */}
      <TableCard
        title="Fleet Register"
        badge={
          <Badge color="brand" size="sm">
            {filteredVehicles.length} vehicles
          </Badge>
        }
        subtitle="Click any vehicle row to inspect telemetry, documents, and driver assignment"
      >
        {paginatedVehicles.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No matching vehicles"
              description="Try clearing your search or filter criteria, or register a new vehicle."
              action={
                <Button color="secondary" size="sm" onPress={resetFilters}>
                  Clear Filters
                </Button>
              }
            />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle / Plate</TableHead>
                <TableHead>Category & Fuel</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Driver</TableHead>
                <TableHead>Odometer</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Next Service</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedVehicles.map((v) => (
                <TableRow key={v.id} onClick={() => onSelectVehicle(v)}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {v.plate.slice(0, 3)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{v.plate}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {v.make} {v.model} ({v.year})
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-slate-800 dark:text-slate-200">{v.category}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {v.fuelType} • {v.seats} seats
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge color={statusColorMap[v.status]} size="sm" dot>
                      {v.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-slate-800 dark:text-slate-200">
                      {v.assignedDriverName || 'Unassigned'}
                    </div>
                    {v.currentTour && (
                      <div className="max-w-[180px] truncate text-xs text-blue-600 dark:text-blue-400">
                        {v.currentTour}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-mono text-xs font-medium">
                    {v.odometer.toLocaleString('en-IN')} km
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className={`h-full rounded-full ${
                            v.healthScore >= 85
                              ? 'bg-emerald-500'
                              : v.healthScore >= 65
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                          }`}
                          style={{ width: `${v.healthScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold">{v.healthScore}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-slate-500 dark:text-slate-400">
                    {v.nextService}
                  </TableCell>
                  <TableCell>
                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => onEditVehicle(v)}
                        title="Edit vehicle"
                        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-400 cursor-pointer"
                      >
                        <Edit02 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setVehicleToDelete(v)}
                        title="Delete vehicle"
                        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 cursor-pointer"
                      >
                        <Trash01 className="h-4 w-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Page <strong>{safePage}</strong> of <strong>{totalPages}</strong> ({filteredVehicles.length} total)
          </span>
          <div className="flex items-center gap-2">
            <Button
              color="secondary"
              size="sm"
              isDisabled={safePage <= 1}
              iconLeading={<ChevronLeft className="h-4 w-4" />}
              onPress={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <Button
              color="secondary"
              size="sm"
              isDisabled={safePage >= totalPages}
              iconTrailing={<ChevronRight className="h-4 w-4" />}
              onPress={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </Button>
          </div>
        </div>
      </TableCard>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(vehicleToDelete)}
        onClose={() => setVehicleToDelete(null)}
        title="Delete Vehicle"
        subtitle={
          vehicleToDelete
            ? `${vehicleToDelete.plate} — ${vehicleToDelete.make} ${vehicleToDelete.model}`
            : ''
        }
        icon={<Trash01 className="h-5 w-5 text-rose-600" />}
        size="sm"
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Are you sure you want to delete vehicle{' '}
          <strong className="text-slate-900 dark:text-white">{vehicleToDelete?.plate}</strong>? This
          removes it from your active fleet register and Firestore.
        </p>
        <div className="mt-5 flex justify-end gap-2.5">
          <Button color="secondary" onPress={() => setVehicleToDelete(null)}>
            Cancel
          </Button>
          <Button
            color="destructive"
            onPress={() => {
              if (vehicleToDelete) {
                onDeleteVehicle(vehicleToDelete.id);
                setVehicleToDelete(null);
              }
            }}
          >
            Delete Vehicle
          </Button>
        </div>
      </Modal>
    </div>
  );
}
