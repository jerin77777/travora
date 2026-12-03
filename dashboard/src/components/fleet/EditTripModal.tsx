'use client';

import React, { useState, useEffect, useMemo } from 'react';
import type { TripTour, Vehicle, Driver, CustomTypeItem } from '@/types/fleet';
import { MarkerPin01 } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SearchableSelect } from '@/components/ui/SearchableSelect';

interface EditTripModalProps {
  tour: TripTour | null;
  onClose: () => void;
  onSaveTour: (tourId: string, updates: Partial<TripTour>) => void;
  vehicles: Vehicle[];
  drivers: Driver[];
  customClientTypes?: string[];
  onSaveCustomType?: (category: CustomTypeItem['category'], value: string) => void;
}

const DEFAULT_CLIENT_TYPES = ['VIP Private', 'Group Tour', 'Airport Shuttle', 'Corporate Escort'];

export function EditTripModal({
  tour,
  onClose,
  onSaveTour,
  vehicles,
  drivers,
  customClientTypes = [],
  onSaveCustomType,
}: EditTripModalProps) {
  const [title, setTitle] = useState('');
  const [tripCode, setTripCode] = useState('');
  const [clientType, setClientType] = useState('VIP Private');
  const [guestName, setGuestName] = useState('');
  const [passengerCount, setPassengerCount] = useState(2);
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [driverName, setDriverName] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [status, setStatus] = useState<TripTour['status']>('Scheduled');
  const [flightNo, setFlightNo] = useState('');

  useEffect(() => {
    if (!tour) return;
    setTitle(tour.title || '');
    setTripCode(tour.tripCode || '');
    setClientType(tour.clientType || 'VIP Private');
    setGuestName(tour.guestName || '');
    setPassengerCount(tour.passengerCount || 1);
    setVehiclePlate(tour.vehiclePlate === 'Pending Vehicle' ? '' : tour.vehiclePlate || '');
    setDriverName(tour.driverName === 'Pending Driver' ? '' : tour.driverName || '');
    setPickupLocation(tour.pickupLocation || '');
    setDropoffLocation(tour.dropoffLocation || '');
    setStartTime(tour.startTime || '');
    setEndTime(tour.endTime || '');
    setStatus(tour.status || 'Scheduled');
    setFlightNo(tour.flightNo || '');
  }, [tour]);

  const allClientTypes = useMemo(
    () => Array.from(new Set([...DEFAULT_CLIENT_TYPES, ...customClientTypes])),
    [customClientTypes]
  );

  if (!tour) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !pickupLocation.trim() || !dropoffLocation.trim()) return;

    onSaveTour(tour.id, {
      tripCode: tripCode.trim().toUpperCase(),
      title: title.trim(),
      clientType,
      guestName: guestName.trim() || 'VIP Guest',
      passengerCount,
      vehiclePlate: vehiclePlate || 'Pending Vehicle',
      driverName: driverName || 'Pending Driver',
      pickupLocation: pickupLocation.trim(),
      dropoffLocation: dropoffLocation.trim(),
      startTime,
      endTime,
      status,
      flightNo: flightNo.trim() || undefined,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={Boolean(tour)}
      onClose={onClose}
      title={`Edit Tour — ${tour.tripCode}`}
      subtitle={tour.title}
      icon={<MarkerPin01 className="h-5 w-5" />}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="Trip Code"
            value={tripCode}
            onChange={(e) => setTripCode(e.target.value)}
            required
          />
          <Input
            label="Tour / Charter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            containerClassName="sm:col-span-2"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SearchableSelect
            label="Client Type"
            value={clientType}
            onChange={setClientType}
            options={allClientTypes}
            allowAddCustom
            onAddCustom={(val) => onSaveCustomType?.('client_type', val)}
            customAddLabel="Save client type"
            required
          />
          <Input
            label="Primary Guest / Group"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
          />
          <Input
            label="Passengers"
            type="number"
            min={1}
            value={passengerCount}
            onChange={(e) => setPassengerCount(Number(e.target.value))}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Pickup Location"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            required
          />
          <Input
            label="Dropoff Location"
            value={dropoffLocation}
            onChange={(e) => setDropoffLocation(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Input label="Start Time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
          <Input label="End Time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
          <Input label="Flight No (Optional)" value={flightNo} onChange={(e) => setFlightNo(e.target.value)} />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TripTour['status'])}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Pending Driver">Pending Driver</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Assign Vehicle</label>
            <select
              value={vehiclePlate}
              onChange={(e) => setVehiclePlate(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="">Pending Vehicle</option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.plate}>
                  {v.plate} — {v.make} {v.model} ({v.seats} seats)
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Assign Chauffeur</label>
            <select
              value={driverName}
              onChange={(e) => setDriverName(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="">Pending Driver</option>
              {drivers.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} ({d.status})
                </option>
              ))}
            </select>
          </div>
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
