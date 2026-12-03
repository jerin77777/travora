'use client';

import React, { useState } from 'react';
import type { TripTour } from '@/types/fleet';
import { MarkerPin01, Plus, Edit02, Trash01 } from '@untitledui/icons';
import { Plane } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge, type BadgeColor } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';

interface TripsViewProps {
  tours: TripTour[];
  onOpenAddTourModal: () => void;
  onEditTour: (tour: TripTour) => void;
  onDeleteTour: (tourId: string) => void;
}

const tourStatusColor: Record<TripTour['status'], BadgeColor> = {
  'In Progress': 'blue',
  Scheduled: 'brand',
  Completed: 'success',
  'Pending Driver': 'warning',
};

export function TripsView({
  tours,
  onOpenAddTourModal,
  onEditTour,
  onDeleteTour,
}: TripsViewProps) {
  const [tourToDelete, setTourToDelete] = useState<TripTour | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Tours &amp; Trips Manifest</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Scheduled tourist excursions, private transfers, and charter dispatching
          </p>
        </div>
        <Button color="primary" size="md" iconLeading={<Plus className="h-4 w-4" />} onPress={onOpenAddTourModal}>
          Schedule New Tour
        </Button>
      </div>

      {tours.length === 0 ? (
        <EmptyState
          title="No trips scheduled"
          description="Dispatch your first tour or airport transfer to see it in the manifest."
          action={
            <Button color="primary" size="sm" onPress={onOpenAddTourModal}>
              Schedule Tour
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge color="brand" size="sm">
                    {tour.tripCode}
                  </Badge>
                  <Badge color={tourStatusColor[tour.status]} size="sm" dot>
                    {tour.status}
                  </Badge>
                  <Badge color="gray" size="sm">
                    {tour.clientType}
                  </Badge>
                  {tour.flightNo && (
                    <Badge color="purple" size="sm" icon={<Plane className="h-3 w-3" />}>
                      {tour.flightNo}
                    </Badge>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{tour.title}</h3>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <MarkerPin01 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>
                    {tour.pickupLocation} → {tour.dropoffLocation}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs">
                <div>
                  <div className="text-slate-400">Guest / Pax</div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {tour.guestName} ({tour.passengerCount} pax)
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Vehicle &amp; Chauffeur</div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {tour.vehiclePlate} • {tour.driverName}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Schedule</div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {tour.startTime} – {tour.endTime}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 border-l border-slate-200 pl-4 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => onEditTour(tour)}
                    title="Edit tour"
                    className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-400 cursor-pointer"
                  >
                    <Edit02 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTourToDelete(tour)}
                    title="Delete tour"
                    className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 cursor-pointer"
                  >
                    <Trash01 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Tour Confirmation Modal */}
      <Modal
        isOpen={Boolean(tourToDelete)}
        onClose={() => setTourToDelete(null)}
        title="Delete Tour"
        subtitle={tourToDelete ? `${tourToDelete.tripCode} • ${tourToDelete.title}` : ''}
        icon={<Trash01 className="h-5 w-5 text-rose-600" />}
        size="sm"
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Are you sure you want to delete tour{' '}
          <strong className="text-slate-900 dark:text-white">{tourToDelete?.tripCode}</strong>? This
          removes it from your trip manifest and Firestore.
        </p>
        <div className="mt-5 flex justify-end gap-2.5">
          <Button color="secondary" onPress={() => setTourToDelete(null)}>
            Cancel
          </Button>
          <Button
            color="destructive"
            onPress={() => {
              if (tourToDelete) {
                onDeleteTour(tourToDelete.id);
                setTourToDelete(null);
              }
            }}
          >
            Delete Tour
          </Button>
        </div>
      </Modal>
    </div>
  );
}
