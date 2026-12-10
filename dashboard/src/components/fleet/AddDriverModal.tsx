'use client';

import React, { useState, useMemo, useEffect } from 'react';
import type { Driver, Vehicle, CustomTypeItem, DriverIdDocument } from '@/types/fleet';
import { UserPlus01, UploadCloud01, Lock01, Eye, EyeOff } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SearchableSelect } from '@/components/ui/SearchableSelect';
import { uploadFileToR2 } from '@/services/r2Storage';

interface AddDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDriver: (driver: Omit<Driver, 'id'>) => void;
  vehicles: Vehicle[];
  customLicenses?: string[];
  onSaveCustomType?: (category: CustomTypeItem['category'], value: string) => void;
}

const DEFAULT_LICENSES = ['Class D (Coach)', 'Class C1 (Van)', 'Class B (VIP Sedan)', 'PSV Commercial', 'HMV Heavy'];

export function AddDriverModal({
  isOpen,
  onClose,
  onAddDriver,
  vehicles,
  customLicenses = [],
  onSaveCustomType,
}: AddDriverModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [driverIdNumber, setDriverIdNumber] = useState('DRV-1001');

  useEffect(() => {
    if (isOpen) {
      setDriverIdNumber(`DRV-${Math.floor(1000 + Math.random() * 9000)}`);
    }
  }, [isOpen]);
  const [licenseNumber, setLicenseNumber] = useState('');
  const [licenseCategory, setLicenseCategory] = useState('Class D (Coach)');
  const [assignedVehiclePlate, setAssignedVehiclePlate] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [documents, setDocuments] = useState<DriverIdDocument[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const allLicenses = useMemo(() => Array.from(new Set([...DEFAULT_LICENSES, ...customLicenses])), [customLicenses]);

  const handleProfileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const res = await uploadFileToR2({ file, folder: 'drivers', subfolder: 'profile', entityId: driverIdNumber });
      setProfileImage(res.fileDataUrl || res.r2Url);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDocUpload = async (e: React.ChangeEvent<HTMLInputElement>, docType: DriverIdDocument['type']) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const res = await uploadFileToR2({ file, folder: 'drivers', subfolder: 'documents', entityId: driverIdNumber });
      setDocuments((prev) => [
        ...prev,
        {
          id: `ddoc-${Date.now()}`,
          type: docType,
          title: docType === 'driving_license' ? 'Driving License' : 'Government ID',
          fileName: res.fileName,
          fileDataUrl: res.fileDataUrl,
          fileSize: res.fileSize,
          uploadedAt: res.uploadedAt,
          r2Url: res.r2Url,
          r2Key: res.r2Key,
        },
      ]);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !password.trim() || !licenseNumber.trim()) return;

    const parts = name.trim().split(/\s+/);
    const initials = parts.length >= 2 ? `${parts[0][0]}${parts[1][0]}`.toUpperCase() : name.slice(0, 2).toUpperCase();

    onAddDriver({
      driverIdNumber: driverIdNumber.trim(),
      name: name.trim(),
      initials,
      avatarBg: '#047857',
      ...(profileImage ? { profileImage } : {}),
      phone: phone.trim(),
      password: password.trim(),
      email: email.trim() || `${name.trim().toLowerCase().replace(/\s+/g, '.')}@travora.com`,
      licenseNumber: licenseNumber.trim().toUpperCase(),
      licenseCategory,
      status: assignedVehiclePlate ? 'On Tour' : 'Available',
      assignedVehiclePlate: assignedVehiclePlate || null,
      rating: 5.0,
      completedTours: 0,
      joinedDate: new Date().toISOString().slice(0, 10),
      documents,
    });

    setName('');
    setPhone('');
    setPassword('');
    setShowPassword(false);
    setEmail('');
    setLicenseNumber('');
    setProfileImage('');
    setDocuments([]);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Onboard Chauffeur / Driver"
      subtitle="Add a verified driver profile with license credentials & R2 ID storage"
      icon={<UserPlus01 className="h-5 w-5" />}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Full Name" placeholder="e.g. Lukas Berger" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Employee / Driver ID" value={driverIdNumber} onChange={(e) => setDriverIdNumber(e.target.value)} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="Phone Number (Login)"
            placeholder="+49 170 5550192"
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
            required
          />
          <Input label="Email Address" type="email" placeholder="driver@travora.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input label="License Number" placeholder="DL-MUC-98421" value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)} required />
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
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Assign Vehicle</label>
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
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-800/30">
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-3 text-xs font-semibold text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <UploadCloud01 className="h-4 w-4 text-emerald-600" />
            {profileImage ? 'Photo Ready ✓' : 'Profile Photo'}
            <input type="file" accept="image/*" className="hidden" onChange={handleProfileUpload} />
          </label>
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-3 text-xs font-semibold text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <UploadCloud01 className="h-4 w-4 text-emerald-600" />
            Driving License
            <input type="file" className="hidden" onChange={(e) => handleDocUpload(e, 'driving_license')} />
          </label>
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-3 text-xs font-semibold text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <UploadCloud01 className="h-4 w-4 text-emerald-600" />
            Gov ID ({documents.length})
            <input type="file" className="hidden" onChange={(e) => handleDocUpload(e, 'aadhar')} />
          </label>
        </div>

        <div className="flex justify-end gap-2.5 pt-2">
          <Button color="secondary" onPress={onClose}>
            Cancel
          </Button>
          <Button type="submit" color="primary" isLoading={isUploading}>
            Onboard Driver
          </Button>
        </div>
      </form>
    </Modal>
  );
}
