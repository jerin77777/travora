'use client';

import React from 'react';
import { Phone01, LinkExternal01 } from '@untitledui/icons';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface DriverAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DriverAppModal({ isOpen, onClose }: DriverAppModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Travora Driver Mobile App"
      subtitle="Live Flutter chauffeur telemetry & trip dispatch companion"
      icon={<Phone01 className="h-5 w-5" />}
      size="lg"
    >
      <div className="flex flex-col gap-4">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-800">
          <iframe
            src="/driver-app/index.html"
            title="Travora Driver App"
            className="h-[520px] w-full border-0"
          />
        </div>
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Served from /driver-app/index.html</span>
          <a
            href="/driver-app/index.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Open Fullscreen <LinkExternal01 className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Button color="secondary" onPress={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
}
