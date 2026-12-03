'use client';

import React, { useState } from 'react';
import type { Organization } from '@/types/fleet';
import { Building02 } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface AddOrganizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddOrganization: (org: Organization) => void;
}

export function AddOrganizationModal({
  isOpen,
  onClose,
  onAddOrganization,
}: AddOrganizationModalProps) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('India');
  const [currency, setCurrency] = useState('INR (₹)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) return;

    const newOrg: Organization = {
      id: `org-${code.trim().toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      code: code.trim().toUpperCase(),
      city: city.trim() || 'HQ',
      country: country.trim() || 'Global',
      currency,
    };

    onAddOrganization(newOrg);
    setName('');
    setCode('');
    setCity('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register Organization Workspace"
      subtitle="Create a multi-tenant fleet branch with isolated vehicles, drivers, and trips"
      icon={<Building02 className="h-5 w-5" />}
      size="md"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Organization Name"
          placeholder="e.g. Travora Kochi Tours"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Branch Code"
            placeholder="e.g. TRV-COK"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <Input
            label="City"
            placeholder="e.g. Kochi"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="INR (₹)">INR (₹)</option>
              <option value="EUR (€)">EUR (€)</option>
              <option value="USD ($)">USD ($)</option>
              <option value="GBP (£)">GBP (£)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2.5 pt-2">
          <Button color="secondary" onPress={onClose}>
            Cancel
          </Button>
          <Button type="submit" color="primary">
            Create Workspace
          </Button>
        </div>
      </form>
    </Modal>
  );
}
