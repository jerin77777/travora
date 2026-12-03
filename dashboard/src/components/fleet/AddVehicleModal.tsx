'use client';

import React, { useState, useMemo } from 'react';
import type { Vehicle, VehicleStatus, Driver, CustomTypeItem, VehicleDocument } from '@/types/fleet';
import { Truck01, UploadCloud01, Trash01 } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SearchableSelect } from '@/components/ui/SearchableSelect';
import { uploadFileToR2, uploadVehicleImagesToR2 } from '@/services/r2Storage';

interface AddVehicleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
  drivers: Driver[];
  customMakes?: string[];
  customCategories?: string[];
  onSaveCustomType?: (category: CustomTypeItem['category'], value: string) => void;
}

const DEFAULT_MAKES = ['Mercedes-Benz', 'Scania', 'Volvo', 'Setra', 'MAN', 'Toyota', 'Force Motors', 'Tata'];
const DEFAULT_CATEGORIES = ['Luxury Coach', 'Executive Van', 'VIP Sedan', 'Touring Bus', 'SUV', 'Mini Coach'];

export function AddVehicleModal({
  isOpen,
  onClose,
  onAddVehicle,
  drivers,
  customMakes = [],
  customCategories = [],
  onSaveCustomType,
}: AddVehicleModalProps) {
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
  const [currentLocation, setCurrentLocation] = useState('Munich Central Depot');
  const [nextService, setNextService] = useState('In 6 months');
  const [insuranceExpiry, setInsuranceExpiry] = useState('2027-06-30');
  const [images, setImages] = useState<string[]>([]);
  const [documents, setDocuments] = useState<VehicleDocument[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const allMakes = useMemo(() => Array.from(new Set([...DEFAULT_MAKES, ...customMakes])), [customMakes]);
  const allCategories = useMemo(() => Array.from(new Set([...DEFAULT_CATEGORIES, ...customCategories])), [customCategories]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setIsUploading(true);
    try {
      const results = await uploadVehicleImagesToR2(files.slice(0, 5 - images.length), plate || 'new');
      setImages((prev) => [...prev, ...results.map((r) => r.r2Url || r.fileDataUrl)].slice(0, 5));
    } finally {
      setIsUploading(false);
    }
  };

  const handleDocUpload = async (e: React.ChangeEvent<HTMLInputElement>, docType: VehicleDocument['type']) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const res = await uploadFileToR2({ file, folder: 'vehicles', subfolder: 'documents', entityId: plate || 'new' });
      const newDoc: VehicleDocument = {
        id: `vdoc-${Date.now()}`,
        type: docType,
        title: docType.toUpperCase().replace('_', ' '),
        fileName: res.fileName,
        fileDataUrl: res.fileDataUrl,
        fileSize: res.fileSize,
        uploadedAt: res.uploadedAt,
        r2Url: res.r2Url,
        r2Key: res.r2Key,
      };
      setDocuments((prev) => [...prev, newDoc]);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plate.trim() || !model.trim()) return;
    const drv = drivers.find((d) => d.id === assignedDriverId);

    onAddVehicle({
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
      nextService,
      seats,
      fuelLevel: 100,
      currentLocation: currentLocation.trim(),
      healthScore: 98,
      insuranceExpiry,
      images,
      documents,
    });

    setPlate('');
    setModel('');
    setImages([]);
    setDocuments([]);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register Fleet Vehicle"
      subtitle="Add a new vehicle with Cloudflare R2 media & compliance documents"
      icon={<Truck01 className="h-5 w-5" />}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="License Plate"
            placeholder="e.g. M-TR 4821"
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
            placeholder="e.g. Sprinter 519 CDI"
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
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Fuel Type</label>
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
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Initial Status</label>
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

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Input label="Year" type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} />
          <Input label="Seats" type="number" value={seats} onChange={(e) => setSeats(Number(e.target.value))} />
          <Input label="Odometer (km)" type="number" value={odometer} onChange={(e) => setOdometer(Number(e.target.value))} />
          <Input label="Insurance Expiry" type="date" value={insuranceExpiry} onChange={(e) => setInsuranceExpiry(e.target.value)} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Assign Driver</label>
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

        {/* R2 Uploads */}
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-800/30">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Vehicle Photos (Max 5 • Cloudflare R2)
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-3 text-xs font-semibold text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <UploadCloud01 className="h-4 w-4 text-emerald-600" />
              {isUploading ? 'Uploading...' : `Upload Images (${images.length}/5)`}
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
            </label>
            {images.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {images.map((img, i) => (
                  <div key={i} className="relative h-12 w-12 overflow-hidden rounded-lg border border-slate-200">
                    <img src={img} alt="Vehicle" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}
                      className="absolute top-0.5 right-0.5 rounded bg-black/60 p-0.5 text-white"
                    >
                      <Trash01 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Compliance Documents (RC / Insurance)
            </label>
            <div className="flex gap-2">
              <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-3 text-xs font-semibold text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                <UploadCloud01 className="h-4 w-4 text-emerald-600" />
                Upload RC
                <input type="file" className="hidden" onChange={(e) => handleDocUpload(e, 'rc')} />
              </label>
              <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-3 text-xs font-semibold text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                <UploadCloud01 className="h-4 w-4 text-emerald-600" />
                Upload Insurance
                <input type="file" className="hidden" onChange={(e) => handleDocUpload(e, 'insurance')} />
              </label>
            </div>
            {documents.length > 0 && (
              <div className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">
                {documents.length} document(s) attached
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2.5 pt-2">
          <Button color="secondary" onPress={onClose}>
            Cancel
          </Button>
          <Button type="submit" color="primary" isLoading={isUploading}>
            Register Vehicle
          </Button>
        </div>
      </form>
    </Modal>
  );
}
