'use client';

import React, { useState, useEffect, useMemo } from 'react';
import type { Vehicle, VehicleStatus, Driver, CustomTypeItem } from '@/types/fleet';
import { Truck01 } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SearchableSelect } from '@/components/ui/SearchableSelect';

interface EditVehicleModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onSaveVehicle: (vehicleId: string, updates: Partial<Vehicle>) => void;
  drivers: Driver[];
  customMakes?: string[];
  customCategories?: string[];
  onSaveCustomType?: (category: CustomTypeItem['category'], value: string) => void;
}

const DEFAULT_MAKES = ['Mercedes-Benz', 'Scania', 'Volvo', 'Setra', 'MAN', 'Toyota', 'Force Motors', 'Tata'];
const DEFAULT_CATEGORIES = ['Luxury Coach', 'Executive Van', 'VIP Sedan', 'Touring Bus', 'SUV', 'Mini Coach'];

export function EditVehicleModal({
  vehicle,
  onClose,
  onSaveVehicle,
  drivers,
  customMakes = [],
  customCategories = [],
  onSaveCustomType,
}: EditVehicleModalProps) {
  const [plate, setPlate] = useState('');
  const [make, setMake] = useState('Mercedes-Benz');
  const [model, setModel] = useState('');
  const [category, setCategory] = useState('Executive Van');
  const [year, setYear] = useState(2025);
  const [fuelType, setFuelType] = useState('Diesel');
  const [status, setStatus] = useState<VehicleStatus>('Active');
  const [assignedDriverId, setAssignedDriverId] = useState('');
  const [odometer, setOdometer] = useState(0);
  const [seats, setSeats] = useState(8);
  const [currentLocation, setCurrentLocation] = useState('');
  const [nextService, setNextService] = useState('');
  const [insuranceExpiry, setInsuranceExpiry] = useState('');
  const [healthScore, setHealthScore] = useState(95);

  useEffect(() => {
    if (!vehicle) return;
    setPlate(vehicle.plate || '');
    setMake(vehicle.make || 'Mercedes-Benz');
    setModel(vehicle.model || '');
    setCategory(vehicle.category || 'Executive Van');
    setYear(vehicle.year || 2025);
    setFuelType(vehicle.fuelType || 'Diesel');
    setStatus(vehicle.status || 'Active');
    setAssignedDriverId(vehicle.assignedDriverId || '');
    setOdometer(vehicle.odometer || 0);
    setSeats(vehicle.seats || 8);
    setCurrentLocation(vehicle.currentLocation || '');
    setNextService(vehicle.nextService || '');
    setInsuranceExpiry(vehicle.insuranceExpiry || '');
    setHealthScore(vehicle.healthScore ?? 95);
  }, [vehicle]);

  const allMakes = useMemo(() => Array.from(new Set([...DEFAULT_MAKES, ...customMakes])), [customMakes]);
  const allCategories = useMemo(
    () => Array.from(new Set([...DEFAULT_CATEGORIES, ...customCategories])),
    [customCategories]
  );

  if (!vehicle) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plate.trim() || !model.trim()) return;
    const drv = drivers.find((d) => d.id === assignedDriverId);

    onSaveVehicle(vehicle.id, {
      plate: plate.trim().toUpperCase(),
      make,
      model: model.trim(),
      category,
      year,
      fuelType,
      status,
      assignedDriverId: drv ? drv.id : null,
      assignedDriverName: drv ? drv.name : 'Unassigned',
      odometer,
      seats,
      currentLocation: currentLocation.trim(),
      nextService: nextService.trim(),
      insuranceExpiry,
      healthScore,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={Boolean(vehicle)}
      onClose={onClose}
      title={`Edit Vehicle — ${vehicle.plate}`}
      subtitle={`${vehicle.make} ${vehicle.model}`}
      icon={<Truck01 className="h-5 w-5" />}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="License Plate"
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            required
          />
          <SearchableSelect
            label="Make / Manufacturer"
            value={make}
            onChange={setMake}
            options={allMakes}
            allowAddCustom
            onAddCustom={(val) => onSaveCustomType?.('vehicle_make', val)}
            customAddLabel="Save make"
            required
          />
          <Input
            label="Model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SearchableSelect
            label="Vehicle Category"
            value={category}
            onChange={setCategory}
            options={allCategories}
            allowAddCustom
            onAddCustom={(val) => onSaveCustomType?.('vehicle_category', val)}
            customAddLabel="Save category"
            required
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Fuel Type
            </label>
            <select
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Petrol">Petrol</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as VehicleStatus)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="Active">Active</option>
              <option value="On Tour">On Tour</option>
              <option value="In service">In service</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          <Input
            label="Year"
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          />
          <Input
            label="Seats"
            type="number"
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
          />
          <Input
            label="Odometer (km)"
            type="number"
            value={odometer}
            onChange={(e) => setOdometer(Number(e.target.value))}
          />
          <Input
            label="Health (%)"
            type="number"
            min={0}
            max={100}
            value={healthScore}
            onChange={(e) => setHealthScore(Number(e.target.value))}
          />
          <Input
            label="Insurance Expiry"
            type="date"
            value={insuranceExpiry}
            onChange={(e) => setInsuranceExpiry(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Assigned Driver
            </label>
            <select
              value={assignedDriverId}
              onChange={(e) => setAssignedDriverId(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="">Unassigned</option>
              {drivers.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.status})
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Current Depot / Location"
            value={currentLocation}
            onChange={(e) => setCurrentLocation(e.target.value)}
          />
          <Input
            label="Next Scheduled Service"
            value={nextService}
            onChange={(e) => setNextService(e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-2.5 pt-2">
          <Button color="secondary" onPress={onClose}>
            Cancel
          </Button>
          <Button type="submit" color="primary">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}
