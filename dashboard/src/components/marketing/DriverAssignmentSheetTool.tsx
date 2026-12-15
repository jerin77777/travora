'use client';

import { useState } from 'react';

interface DutyRow {
  id: number;
  date: string;
  tripRef: string;
  route: string;
  reportingTime: string;
  vehicle: string;
  driver: string;
  odometer: string;
  battaNote: string;
}

const createEmptyRow = (id: number): DutyRow => ({
  id,
  date: '',
  tripRef: '',
  route: '',
  reportingTime: '',
  vehicle: '',
  driver: '',
  odometer: '',
  battaNote: '',
});

export function DriverAssignmentSheetTool() {
  const [rows, setRows] = useState<DutyRow[]>(() => [1, 2, 3, 4, 5, 6].map(createEmptyRow));

  function updateCell(id: number, key: keyof Omit<DutyRow, 'id'>, value: string) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [key]: value } : r)));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 print:hidden">
        <p className="text-sm text-slate-600">
          Formula-free daily duty sheet. Fill rows on screen or print blank A4 landscape copies.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRows((prev) => [...prev, createEmptyRow(prev.length + 1)])}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            + Add row
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
          >
            Print Duty Sheet
          </button>
        </div>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-4">
        {[
          ['Company / Depot', 'Depot or city'],
          ['Duty Date', 'DD/MM/YYYY'],
          ['Shift / Summary', 'Morning / Full day'],
          ['Prepared By (Dispatcher)', 'Coordinator name'],
        ].map(([label, ph]) => (
          <div key={label}>
            <span className="text-xs font-semibold text-slate-500">{label}</span>
            <input
              type="text"
              placeholder={ph}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[960px] text-left text-xs">
          <thead className="bg-slate-50 text-slate-700">
            <tr className="border-b border-slate-200">
              <th className="p-3 font-bold">Date</th>
              <th className="p-3 font-bold">Trip / Ref</th>
              <th className="p-3 font-bold">Route (Pickup → Drop)</th>
              <th className="p-3 font-bold">Reporting Time</th>
              <th className="p-3 font-bold">Vehicle Plate &amp; Seats</th>
              <th className="p-3 font-bold">Driver Name &amp; Phone</th>
              <th className="p-3 font-bold">Start / End km</th>
              <th className="p-3 font-bold">Batta / Halt Note</th>
              <th className="p-3 font-bold">Sign-off</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="p-2">
                  <input
                    type="text"
                    value={row.date}
                    onChange={(e) => updateCell(row.id, 'date', e.target.value)}
                    placeholder="DD/MM"
                    className="w-16 rounded border border-slate-200 px-2 py-1.5"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="text"
                    value={row.tripRef}
                    onChange={(e) => updateCell(row.id, 'tripRef', e.target.value)}
                    placeholder="Ref #"
                    className="w-20 rounded border border-slate-200 px-2 py-1.5"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="text"
                    value={row.route}
                    onChange={(e) => updateCell(row.id, 'route', e.target.value)}
                    placeholder="Pickup → Drop"
                    className="w-40 rounded border border-slate-200 px-2 py-1.5"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="text"
                    value={row.reportingTime}
                    onChange={(e) => updateCell(row.id, 'reportingTime', e.target.value)}
                    placeholder="06:00 AM"
                    className="w-20 rounded border border-slate-200 px-2 py-1.5"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="text"
                    value={row.vehicle}
                    onChange={(e) => updateCell(row.id, 'vehicle', e.target.value)}
                    placeholder="Plate / 17S"
                    className="w-28 rounded border border-slate-200 px-2 py-1.5"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="text"
                    value={row.driver}
                    onChange={(e) => updateCell(row.id, 'driver', e.target.value)}
                    placeholder="Name & mobile"
                    className="w-32 rounded border border-slate-200 px-2 py-1.5"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="text"
                    value={row.odometer}
                    onChange={(e) => updateCell(row.id, 'odometer', e.target.value)}
                    placeholder="____ / ____"
                    className="w-24 rounded border border-slate-200 px-2 py-1.5"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="text"
                    value={row.battaNote}
                    onChange={(e) => updateCell(row.id, 'battaNote', e.target.value)}
                    placeholder="Batta / halt"
                    className="w-28 rounded border border-slate-200 px-2 py-1.5"
                  />
                </td>
                <td className="p-2 text-slate-400">__________</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
