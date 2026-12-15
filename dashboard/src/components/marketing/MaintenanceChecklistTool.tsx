'use client';

import { useState } from 'react';

type StatusValue = 'pass' | 'attn' | 'fail' | '';

interface ChecklistSection {
  title: string;
  items: { id: string; label: string; detail: string }[];
}

const SECTIONS: ChecklistSection[] = [
  {
    title: 'Part 1: Pre-trip checklist (before every departure)',
    items: [
      { id: 'puc', label: 'PUC certificate', detail: 'Valid original or authorised copy on board, not expired' },
      { id: 'fc', label: 'Fitness Certificate (FC)', detail: 'Current commercial fitness certificate valid for route' },
      { id: 'permit', label: 'Permit & Insurance', detail: 'State/All-India permit, tax receipt, active insurance & RC copy' },
      { id: 'tyres', label: 'Tyres & wheel nuts', detail: 'Visible tread, sidewall cuts, proper inflation, lug nuts tight' },
      { id: 'spare', label: 'Spare wheel & tools', detail: 'Inflated spare tyre, working jack and wheel spanner present' },
      { id: 'brakes', label: 'Service & parking brakes', detail: 'Firm pedal feel, no pulling, handbrake holds on incline' },
      { id: 'lights', label: 'Lights & indicators', detail: 'Headlights (high/low), brake lights, reverse lamp, indicators, hazards' },
      { id: 'wipers', label: 'Wipers, mirrors & horn', detail: 'Blade condition, washer fluid, side/rear mirrors, working horn' },
      { id: 'fire', label: 'Fire extinguisher', detail: 'Mounted cleanly, pressure gauge in green zone, within inspection date' },
      { id: 'firstaid', label: 'First-aid kit', detail: 'Sealed, stocked, accessible inside cabin' },
      { id: 'dash', label: 'Dashboard warning lights', detail: 'No persistent engine, ABS, battery or oil pressure warnings' },
      { id: 'cabin', label: 'Cabin, AC & seatbelts', detail: 'AC cooling, passenger seatbelts, grab handles, emergency exit clear' },
    ],
  },
  {
    title: 'Part 2: Weekly depot checklist',
    items: [
      { id: 'oil', label: 'Engine oil level', detail: 'Dipstick within min–max range; check oil colour and top-up need' },
      { id: 'coolant', label: 'Coolant & radiator hoses', detail: 'Reservoir at cold mark; no soft, cracked or leaking hoses' },
      { id: 'fluid', label: 'Brake & clutch fluid', detail: 'Reservoir level normal; inspect for dark contamination' },
      { id: 'battery', label: 'Battery & terminals', detail: 'Clean terminals, tight clamps, no corrosion, strong cranking' },
      { id: 'leaks', label: 'Underbody leaks', detail: 'Check parked bay for oil, diesel, coolant or gear-oil drips' },
      { id: 'pressure', label: 'Tyre pressure (cold)', detail: 'Measured with gauge across all axles including rear inner duals' },
      { id: 'exit', label: 'Emergency hammer & doors', detail: 'Coach emergency glass hammers in place; passenger door latches smooth' },
    ],
  },
  {
    title: 'Part 3: Monthly / workshop review checklist',
    items: [
      { id: 'pads', label: 'Brake pads, linings & drums', detail: 'Remaining lining thickness measured; check uneven wear' },
      { id: 'susp', label: 'Suspension & steering play', detail: 'Leaf springs, shock absorbers, tie-rod ends and steering joints' },
      { id: 'belts', label: 'Belts & air/fuel filters', detail: 'Fan/alternator belt cracks or tension; clean or replace clogged filters' },
      { id: 'align', label: 'Wheel alignment & rotation', detail: 'Review uneven tyre shoulder wear; schedule rotation/alignment' },
      { id: 'ac', label: 'AC condenser & blowers', detail: 'Clean condenser fins, check refrigerant cooling efficiency' },
      { id: 'service', label: 'Scheduled oil service due', detail: 'Compare current odometer km against next manufacturer service interval' },
    ],
  },
];

export function MaintenanceChecklistTool() {
  const [statuses, setStatuses] = useState<Record<string, StatusValue>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 print:hidden">
        <p className="text-sm text-slate-600">
          Tick statuses on screen or print a clean A4 copy for your depot supervisor.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setStatuses({});
              setNotes({});
            }}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Clear ticks
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
          >
            Print / Save PDF
          </button>
        </div>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
        <div>
          <span className="text-xs font-semibold text-slate-500">Vehicle Registration No.</span>
          <input
            type="text"
            placeholder="e.g. KA-01-AB-1234"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <span className="text-xs font-semibold text-slate-500">Odometer (km)</span>
          <input
            type="text"
            placeholder="e.g. 84,250"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <span className="text-xs font-semibold text-slate-500">Date &amp; Checked By</span>
          <input
            type="text"
            placeholder="Date / Driver or Supervisor"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      {SECTIONS.map((section) => (
        <div key={section.title} className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <h3 className="text-base font-bold text-slate-950">{section.title}</h3>
          </div>
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="p-3.5 font-semibold">Check item</th>
                <th className="p-3.5 font-semibold">What to verify</th>
                <th className="p-3.5 font-semibold">Status</th>
                <th className="p-3.5 font-semibold">Notes / Action needed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {section.items.map((item) => {
                const current = statuses[item.id] ?? '';
                return (
                  <tr key={item.id}>
                    <td className="p-3.5 font-semibold text-slate-900">{item.label}</td>
                    <td className="p-3.5 text-slate-600">{item.detail}</td>
                    <td className="p-3.5">
                      <div className="flex gap-1.5">
                        {(['pass', 'attn', 'fail'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() =>
                              setStatuses((prev) => ({
                                ...prev,
                                [item.id]: prev[item.id] === st ? '' : st,
                              }))
                            }
                            className={`rounded border px-2 py-1 text-xs font-semibold capitalize ${
                              current === st
                                ? st === 'pass'
                                  ? 'border-emerald-700 bg-emerald-700 text-white'
                                  : st === 'attn'
                                    ? 'border-amber-600 bg-amber-500 text-white'
                                    : 'border-red-700 bg-red-600 text-white'
                                : 'border-slate-300 bg-white text-slate-600'
                            }`}
                          >
                            {st === 'attn' ? 'Attn' : st}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <input
                        type="text"
                        value={notes[item.id] ?? ''}
                        onChange={(e) =>
                          setNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
                        }
                        placeholder="Optional note..."
                        className="w-full rounded border border-slate-200 px-2.5 py-1 text-xs"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
