'use client';

import React, { useState, useMemo, useEffect } from 'react';
import type { TripTour, Vehicle, Driver, CustomTypeItem, TripCustomer } from '@/types/fleet';
import { MarkerPin01, Plus, Trash01 } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SearchableSelect } from '@/components/ui/SearchableSelect';
import { LocationSearchInput, type GeoCoordinates } from '@/components/fleet/LocationSearchInput';
import { TripRoutePreviewMap } from '@/components/fleet/TripRoutePreviewMap';

interface AddTripModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTour: (tour: Omit<TripTour, 'id'>) => void;
  vehicles: Vehicle[];
  drivers: Driver[];
  customClientTypes?: string[];
  onSaveCustomType?: (category: CustomTypeItem['category'], value: string) => void;
  existingCustomers?: TripCustomer[];
}

const DEFAULT_CLIENT_TYPES = ['VIP Private', 'Group Tour', 'Airport Shuttle', 'Corporate Escort'];

export function AddTripModal({
  isOpen,
  onClose,
  onAddTour,
  vehicles,
  drivers,
  customClientTypes = [],
  onSaveCustomType,
  existingCustomers = [],
}: AddTripModalProps) {
  const [title, setTitle] = useState('');
  const [tripCode, setTripCode] = useState('TRV-101');

  useEffect(() => {
    if (isOpen) {
      setTripCode(`TRV-${Math.floor(100 + Math.random() * 899)}`);
    }
  }, [isOpen]);
  const [clientType, setClientType] = useState('VIP Private');
  const [guestName, setGuestName] = useState('');
  const [passengerCount, setPassengerCount] = useState(2);
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [driverName, setDriverName] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupCoords, setPickupCoords] = useState<GeoCoordinates | null>(null);
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [dropoffCoords, setDropoffCoords] = useState<GeoCoordinates | null>(null);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [status, setStatus] = useState<TripTour['status']>('Scheduled');
  const [customers, setCustomers] = useState<TripCustomer[]>([{ name: '', phone: '' }]);

  const allClientTypes = useMemo(
    () => Array.from(new Set([...DEFAULT_CLIENT_TYPES, ...customClientTypes])),
    [customClientTypes]
  );

  const handleCustomerChange = (idx: number, field: 'name' | 'phone', val: string) => {
    setCustomers((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };

      if (field === 'phone') {
        const digits = val.replace(/[^0-9]/g, '');
        if (digits.length >= 6) {
          const match = existingCustomers.find(
            (c) => c.phone.replace(/[^0-9]/g, '') === digits
          );
          if (match && !next[idx].name) {
            next[idx].name = match.name;
          }
        }
      }
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !pickupLocation.trim() || !dropoffLocation.trim()) return;

    const validCustomers = customers.filter((c) => c.name.trim() || c.phone.trim());
    const primaryGuest = guestName.trim() || validCustomers[0]?.name || 'VIP Guest';

    onAddTour({
      tripCode: tripCode.trim().toUpperCase(),
      title: title.trim(),
      clientType,
      guestName: primaryGuest,
      passengerCount,
      vehiclePlate: vehiclePlate || 'Pending Vehicle',
      driverName: driverName || 'Pending Driver',
      pickupLocation: pickupLocation.trim(),
      ...(pickupCoords ? { pickupLat: pickupCoords.lat, pickupLng: pickupCoords.lng } : {}),
      dropoffLocation: dropoffLocation.trim(),
      ...(dropoffCoords ? { dropoffLat: dropoffCoords.lat, dropoffLng: dropoffCoords.lng } : {}),
      startTime,
      endTime,
      status,
      customers: validCustomers,
    });

    setTitle('');
    setGuestName('');
    setPickupLocation('');
    setPickupCoords(null);
    setDropoffLocation('');
    setDropoffCoords(null);
    setCustomers([{ name: '', phone: '' }]);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Schedule & Dispatch Tour"
      subtitle="Assign vehicle, chauffeur, and notify driver via FCM V1"
      icon={<MarkerPin01 className="h-5 w-5" />}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input label="Trip Code" value={tripCode} onChange={(e) => setTripCode(e.target.value)} required />
          <Input
            label="Tour / Charter Title"
            placeholder="e.g. Neuschwanstein Castle VIP Tour"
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
            placeholder="e.g. Dr. Weber Party"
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
          <LocationSearchInput
            label="Pickup Location"
            placeholder="Search pickup city, airport, or address..."
            value={pickupLocation}
            coordinates={pickupCoords}
            onChangeText={(text) => {
              setPickupLocation(text);
              setPickupCoords(null);
            }}
            onSelectLocation={(label, coords) => {
              setPickupLocation(label);
              setPickupCoords(coords);
            }}
            required
          />
          <LocationSearchInput
            label="Dropoff Location"
            placeholder="Search dropoff city, hotel, or landmark..."
            value={dropoffLocation}
            coordinates={dropoffCoords}
            onChangeText={(text) => {
              setDropoffLocation(text);
              setDropoffCoords(null);
            }}
            onSelectLocation={(label, coords) => {
              setDropoffLocation(label);
              setDropoffCoords(coords);
            }}
            required
          />
        </div>

        <TripRoutePreviewMap
          pickupLabel={pickupLocation}
          dropoffLabel={dropoffLocation}
          pickupCoords={pickupCoords}
          dropoffCoords={dropoffCoords}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input label="Start Time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
          <Input label="End Time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TripTour['status'])}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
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

        {/* Customer Contacts */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Passenger Contacts (Auto-fills known phone numbers)
            </span>
            <Button
              color="tertiary"
              size="sm"
              iconLeading={<Plus className="h-3.5 w-3.5" />}
              onPress={() => setCustomers((prev) => [...prev, { name: '', phone: '' }])}
            >
              Add Contact
            </Button>
          </div>
          <div className="flex flex-col gap-2">
            {customers.map((c, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Phone number"
                  value={c.phone}
                  onChange={(e) => handleCustomerChange(idx, 'phone', e.target.value)}
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                />
                <input
                  type="text"
                  placeholder="Passenger name"
                  value={c.name}
                  onChange={(e) => handleCustomerChange(idx, 'name', e.target.value)}
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                />
                {customers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setCustomers((prev) => prev.filter((_, i) => i !== idx))}
                    className="rounded p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                  >
                    <Trash01 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2.5 pt-2">
          <Button color="secondary" onPress={onClose}>
            Cancel
          </Button>
          <Button type="submit" color="primary">
            Schedule
          </Button>
        </div>
      </form>
    </Modal>
  );
}
