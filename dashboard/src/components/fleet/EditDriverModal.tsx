'use client';

import React, { useState, useEffect, useMemo } from 'react';
import type { Driver, Vehicle, CustomTypeItem } from '@/types/fleet';
import { Users01, Lock01, Eye, EyeOff } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SearchableSelect } from '@/components/ui/SearchableSelect';

interface EditDriverModalProps {
  driver: Driver | null;
  onClose: () => void;
  onSaveDriver: (driverId: string, updates: Partial<Driver>) => void;
  vehicles: Vehicle[];
  customLicenses?: string[];
  onSaveCustomType?: (category: CustomTypeItem['category'], value: string) => void;
}

const DEFAULT_LICENSES = ['Class D (Coach)', 'Class C1 (Van)', 'Class B (VIP Sedan)', 'PSV Commercial', 'HMV Heavy'];

export function EditDriverModal({
  driver,
  onClose,
  onSaveDriver,
  vehicles,
  customLicenses = [],
  onSaveCustomType,
}: EditDriverModalProps) {
  const [name, setName] = useState('');
  const [driverIdNumber, setDriverIdNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [licenseCategory, setLicenseCategory] = useState('Class D (Coach)');
  const [status, setStatus] = useState<Driver['status']>('Available');
  const [assignedVehiclePlate, setAssignedVehiclePlate] = useState('');
  const [rating, setRating] = useState(5.0);

  useEffect(() => {
    if (!driver) return;
    setName(driver.name || '');
    setDriverIdNumber(driver.driverIdNumber || driver.id);
    setPhone(driver.phone || '');
    setPassword(driver.password || '');
    setShowPassword(false);
    setEmail(driver.email || '');
    setLicenseNumber(driver.licenseNumber || '');
    setLicenseCategory(driver.licenseCategory || 'Class D (Coach)');
    setStatus(driver.status || 'Available');
    setAssignedVehiclePlate(driver.assignedVehiclePlate || '');
    setRating(driver.rating ?? 5.0);
  }, [driver]);

  const allLicenses = useMemo(
    () => Array.from(new Set([...DEFAULT_LICENSES, ...customLicenses])),
    [customLicenses]
  );

  if (!driver) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !licenseNumber.trim()) return;

    const parts = name.trim().split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : name.slice(0, 2).toUpperCase();

    onSaveDriver(driver.id, {
      name: name.trim(),
      initials,
      driverIdNumber: driverIdNumber.trim(),
      phone: phone.trim(),
      ...(password.trim() ? { password: password.trim() } : {}),
      email: email.trim(),
      licenseNumber: licenseNumber.trim().toUpperCase(),
      licenseCategory,
      status,
      assignedVehiclePlate: assignedVehiclePlate || null,
      rating,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={Boolean(driver)}
      onClose={onClose}
      title={`Edit Driver — ${driver.name}`}
      subtitle={`${driver.driverIdNumber || driver.id} • ${driver.licenseCategory}`}
      icon={<Users01 className="h-5 w-5" />}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Employee / Driver ID"
            value={driverIdNumber}
            onChange={(e) => setDriverIdNumber(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="Phone Number (Login)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <Input
            label="Driver Login Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Set login password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            iconLeading={<Lock01 className="h-4 w-4" />}
            iconTrailing={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="License Number"
            value={licenseNumber}
            onChange={(e) => setLicenseNumber(e.target.value)}
            required
          />
          <SearchableSelect
            label="License Category"
            value={licenseCategory}
            onChange={setLicenseCategory}
            options={allLicenses}
            allowAddCustom
            onAddCustom={(val) => onSaveCustomType?.('license_category', val)}
            customAddLabel="Save license class"
            required
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Driver['status'])}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="Available">Available</option>
              <option value="On Tour">On Tour</option>
              <option value="Off Duty">Off Duty</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Assigned Vehicle
            </label>
            <select
              value={assignedVehiclePlate}
              onChange={(e) => setAssignedVehiclePlate(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="">Unassigned</option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.plate}>
                  {v.plate} — {v.make} {v.model}
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Rating (1.0 - 5.0)"
            type="number"
            step="0.1"
            min={1}
            max={5}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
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
