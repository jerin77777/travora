'use client';

import React, { useState, useMemo } from 'react';
import type {
  TripTour,
  Driver,
  Vehicle,
  MaintenanceItem,
  FuelLog,
  TripFeedback,
  Organization,
} from '@/types/fleet';
import { Download01, MarkerPin01, Users01, Tool02, Star01, Plus } from '@untitledui/icons';
import { Fuel } from 'lucide-react';
import {
  exportTripReportsCsv,
  exportDriverReportsCsv,
  exportFuelReportsCsv,
  exportMaintenanceReportsCsv,
  exportFeedbackReportsCsv,
  exportMasterFleetSummaryCsv,
} from '@/utils/csvExport';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import {
  TableCard,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/Table';

type ReportTab = 'trips' | 'drivers' | 'fuel' | 'maintenance' | 'feedback';

interface ReportsViewProps {
  trips: TripTour[];
  drivers: Driver[];
  vehicles: Vehicle[];
  maintenance: MaintenanceItem[];
  fuelLogs: FuelLog[];
  feedback: TripFeedback[];
  onAddFeedback: (fb: TripFeedback) => void;
  currentOrg?: Organization;
}

export function ReportsView({
  trips,
  drivers,
  vehicles,
  maintenance,
  fuelLogs,
  feedback,
  onAddFeedback,
  currentOrg,
}: ReportsViewProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>('trips');
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  const [fbTripCode, setFbTripCode] = useState(trips[0]?.tripCode || 'TRV-101');
  const [fbCustomer, setFbCustomer] = useState('');
  const [fbRating, setFbRating] = useState(5);
  const [fbComment, setFbComment] = useState('');
  const [fbCategory, setFbCategory] = useState<TripFeedback['category']>('Service Quality');

  const currency = currentOrg?.currency?.includes('EUR') ? '€' : '₹';

  const avgRating = useMemo(() => {
    if (feedback.length === 0) return '5.0';
    return (feedback.reduce((acc, f) => acc + f.rating, 0) / feedback.length).toFixed(1);
  }, [feedback]);

  const handleExportCurrent = () => {
    switch (activeTab) {
      case 'trips':
        exportTripReportsCsv(trips);
        break;
      case 'drivers':
        exportDriverReportsCsv(drivers, trips);
        break;
      case 'fuel':
        exportFuelReportsCsv(fuelLogs, vehicles, currency);
        break;
      case 'maintenance':
        exportMaintenanceReportsCsv(maintenance, vehicles, currency);
        break;
      case 'feedback':
        exportFeedbackReportsCsv(feedback);
        break;
    }
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbCustomer.trim() || !fbComment.trim()) return;
    const matchedTrip = trips.find((t) => t.tripCode === fbTripCode);
    const newItem: TripFeedback = {
      id: `fb-${Date.now()}`,
      organizationId: currentOrg?.id || 'org-travora-munich',
      tripCode: fbTripCode,
      customerName: fbCustomer.trim(),
      driverName: matchedTrip?.driverName || drivers[0]?.name || 'Assigned Driver',
      vehiclePlate: matchedTrip?.vehiclePlate || vehicles[0]?.plate || 'TRV-001',
      rating: fbRating,
      comment: fbComment.trim(),
      category: fbCategory,
      sentiment: fbRating >= 4 ? 'Positive' : fbRating === 3 ? 'Neutral' : 'Critical',
      date: new Date().toISOString().slice(0, 10),
      status: 'Reviewed',
    };
    onAddFeedback(newItem);
    setFbCustomer('');
    setFbComment('');
    setIsFeedbackModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <Tabs
          selectedKey={activeTab}
          onSelectionChange={(k) => setActiveTab(k as ReportTab)}
          items={[
            { id: 'trips', label: 'Trips', badge: trips.length, icon: <MarkerPin01 className="h-3.5 w-3.5" /> },
            { id: 'drivers', label: 'Drivers', badge: drivers.length, icon: <Users01 className="h-3.5 w-3.5" /> },
            { id: 'fuel', label: 'Fuel', badge: fuelLogs.length, icon: <Fuel className="h-3.5 w-3.5" /> },
            { id: 'maintenance', label: 'Maintenance', badge: maintenance.length, icon: <Tool02 className="h-3.5 w-3.5" /> },
            { id: 'feedback', label: 'Feedback', badge: `${avgRating}★`, icon: <Star01 className="h-3.5 w-3.5" /> },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2.5">
          {activeTab === 'feedback' && (
            <Button
              color="secondary"
              size="sm"
              iconLeading={<Plus className="h-3.5 w-3.5" />}
              onPress={() => setIsFeedbackModalOpen(true)}
            >
              Log Feedback
            </Button>
          )}
          <Button
            color="secondary"
            size="sm"
            iconLeading={<Download01 className="h-3.5 w-3.5" />}
            onPress={handleExportCurrent}
          >
            Export Tab CSV
          </Button>
          <Button
            color="primary"
            size="sm"
            iconLeading={<Download01 className="h-3.5 w-3.5" />}
            onPress={() =>
              exportMasterFleetSummaryCsv({
                trips,
                drivers,
                fuelLogs,
                maintenance,
                feedback,
                orgName: currentOrg?.name || 'Travora Fleet',
                currency,
              })
            }
          >
            Master Audit CSV
          </Button>
        </div>
      </div>

      {/* Report Table Content */}
      <TableCard
        title={`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Audit Report`}
        subtitle="Real-time operational ledger ready for CSV export"
      >
        {activeTab === 'trips' && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead>Vehicle / Driver</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trips.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="font-mono text-xs font-bold">{t.tripCode}</TableCell>
                  <TableCell className="font-medium">{t.title}</TableCell>
                  <TableCell>{t.guestName} ({t.passengerCount})</TableCell>
                  <TableCell className="text-xs">{t.vehiclePlate} • {t.driverName}</TableCell>
                  <TableCell>
                    <Badge color={t.status === 'Completed' ? 'success' : 'blue'} size="sm">
                      {t.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {activeTab === 'drivers' && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Driver</TableHead>
                <TableHead>License</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Completed Tours</TableHead>
                <TableHead>Rating</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {drivers.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-semibold">{d.name}</TableCell>
                  <TableCell className="text-xs">{d.licenseNumber} ({d.licenseCategory})</TableCell>
                  <TableCell className="font-mono text-xs">{d.assignedVehiclePlate || 'Unassigned'}</TableCell>
                  <TableCell>{d.completedTours}</TableCell>
                  <TableCell className="font-semibold text-amber-600">★ {d.rating.toFixed(1)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {activeTab === 'fuel' && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Plate</TableHead>
                <TableHead>Station</TableHead>
                <TableHead>Litres</TableHead>
                <TableHead>Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fuelLogs.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="text-xs">{f.date}</TableCell>
                  <TableCell className="font-bold">{f.vehiclePlate}</TableCell>
                  <TableCell>{f.station}</TableCell>
                  <TableCell className="font-mono text-xs">{f.litres.toFixed(1)} L</TableCell>
                  <TableCell className="font-semibold">{currency}{f.totalCost.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {activeTab === 'maintenance' && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plate</TableHead>
                <TableHead>Service Type</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {maintenance.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-bold">{m.vehiclePlate}</TableCell>
                  <TableCell>{m.serviceType}</TableCell>
                  <TableCell className="text-xs">{m.provider}</TableCell>
                  <TableCell className="font-semibold">{currency}{m.cost.toLocaleString('en-IN')}</TableCell>
                  <TableCell>
                    <Badge color={m.status === 'Completed' ? 'success' : 'warning'} size="sm">
                      {m.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {activeTab === 'feedback' && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trip</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Sentiment</TableHead>
                <TableHead>Comment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feedback.map((fb) => (
                <TableRow key={fb.id}>
                  <TableCell className="font-mono text-xs font-bold">{fb.tripCode}</TableCell>
                  <TableCell className="font-semibold">{fb.customerName}</TableCell>
                  <TableCell className="text-xs">{fb.category}</TableCell>
                  <TableCell className="font-semibold text-amber-600">★ {fb.rating}/5</TableCell>
                  <TableCell>
                    <Badge
                      color={
                        fb.sentiment === 'Positive'
                          ? 'success'
                          : fb.sentiment === 'Neutral'
                            ? 'warning'
                            : 'error'
                      }
                      size="sm"
                    >
                      {fb.sentiment}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate text-xs">{fb.comment}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </TableCard>

      {/* Log Feedback Modal */}
      <Modal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        title="Log Passenger Feedback"
        subtitle="Record post-trip CSAT review"
        size="md"
      >
        <form onSubmit={handleSubmitFeedback} className="flex flex-col gap-4">
          <Input
            label="Trip Code"
            value={fbTripCode}
            onChange={(e) => setFbTripCode(e.target.value)}
            required
          />
          <Input
            label="Customer Name"
            value={fbCustomer}
            onChange={(e) => setFbCustomer(e.target.value)}
            placeholder="e.g. Elena Rostova"
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Category</label>
              <select
                value={fbCategory}
                onChange={(e) => setFbCategory(e.target.value as TripFeedback['category'])}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="Service Quality">Service Quality</option>
                <option value="Driver Conduct">Driver Conduct</option>
                <option value="Vehicle Cleanliness">Vehicle Cleanliness</option>
                <option value="Punctuality">Punctuality</option>
                <option value="Route Comfort">Route Comfort</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Rating (1-5)</label>
              <select
                value={fbRating}
                onChange={(e) => setFbRating(Number(e.target.value))}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Comment</label>
            <textarea
              rows={3}
              value={fbComment}
              onChange={(e) => setFbComment(e.target.value)}
              required
              placeholder="Passenger feedback details..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button color="secondary" onPress={() => setIsFeedbackModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" color="primary">
              Save Feedback
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
