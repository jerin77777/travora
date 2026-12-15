'use client';

import { useState } from 'react';

interface CalcInputs {
  distance: number;
  kmpl: number;
  pricePerLitre: number;
  tolls: number;
  parking: number;
  batta: number;
  driverDays: number;
  nightHalt: number;
  permits: number;
  perKmRate: number;
  seats: number;
}

const INITIAL_INPUTS: CalcInputs = {
  distance: 500,
  kmpl: 10,
  pricePerLitre: 90,
  tolls: 900,
  parking: 300,
  batta: 600,
  driverDays: 2,
  nightHalt: 500,
  permits: 800,
  perKmRate: 4,
  seats: 17,
};

function formatInr(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export function TripCostCalculator() {
  const [inputs, setInputs] = useState<CalcInputs>(INITIAL_INPUTS);
  const [copied, setCopied] = useState(false);

  function updateField(key: keyof CalcInputs, raw: string) {
    const parsed = Number(raw);
    setInputs((prev) => ({
      ...prev,
      [key]: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0,
    }));
  }

  const fuelLitres = inputs.kmpl > 0 ? inputs.distance / inputs.kmpl : 0;
  const fuelCost = fuelLitres * inputs.pricePerLitre;
  const driverBattaTotal = inputs.driverDays * inputs.batta;
  const vehicleRunningCost = inputs.distance * inputs.perKmRate;

  const totalTripCost =
    fuelCost +
    inputs.tolls +
    inputs.parking +
    driverBattaTotal +
    inputs.nightHalt +
    inputs.permits +
    vehicleRunningCost;

  const costPerKm = inputs.distance > 0 ? totalTripCost / inputs.distance : 0;
  const costPerSeat = inputs.seats > 0 ? totalTripCost / inputs.seats : 0;

  async function handleCopy() {
    const text = [
      `Trip Cost Estimate (${inputs.distance} km, ${inputs.seats} seats)`,
      `Fuel required: ${fuelLitres.toFixed(1)} L (${formatInr(fuelCost)})`,
      `Tolls: ${formatInr(inputs.tolls)} | Parking: ${formatInr(inputs.parking)}`,
      `Driver batta (${inputs.driverDays} days): ${formatInr(driverBattaTotal)} | Night halt: ${formatInr(inputs.nightHalt)}`,
      `Permits/taxes: ${formatInr(inputs.permits)} | Vehicle running allowance: ${formatInr(vehicleRunningCost)}`,
      `Total Trip Cost: ${formatInr(totalTripCost)}`,
      `Cost per km: ₹${costPerKm.toFixed(2)}/km | Cost per seat: ${formatInr(costPerSeat)}/seat`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const fields: { key: keyof CalcInputs; label: string; unit: string; step?: string }[] = [
    { key: 'distance', label: 'Total trip distance (round trip)', unit: 'km' },
    { key: 'kmpl', label: 'Fuel mileage / efficiency', unit: 'km/L', step: '0.5' },
    { key: 'pricePerLitre', label: 'Diesel / fuel price', unit: '₹/L', step: '0.5' },
    { key: 'tolls', label: 'Highway & FASTag tolls', unit: '₹' },
    { key: 'parking', label: 'Parking & entry fees', unit: '₹' },
    { key: 'batta', label: 'Driver batta per day', unit: '₹/day' },
    { key: 'driverDays', label: 'Trip duration (driver days)', unit: 'days' },
    { key: 'nightHalt', label: 'Night halt allowance (total)', unit: '₹' },
    { key: 'permits', label: 'State permits & border taxes', unit: '₹' },
    { key: 'perKmRate', label: 'Vehicle running / wear rate', unit: '₹/km', step: '0.5' },
    { key: 'seats', label: 'Passenger seats (per-seat split)', unit: 'seats' },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-950">Route &amp; expense inputs</h2>
            <p className="mt-1 text-xs text-slate-500">
              Example editable inputs — replace with your vehicle and route figures.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInputs(INITIAL_INPUTS)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Reset sample
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => (
            <label key={f.key} className="block">
              <span className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>{f.label}</span>
                <span className="text-slate-400">{f.unit}</span>
              </span>
              <input
                type="number"
                min={0}
                step={f.step ?? '1'}
                value={inputs[f.key]}
                onChange={(e) => updateField(f.key, e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-slate-950 p-6 text-white sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-400">
            Estimated operating cost floor
          </p>
          <div className="mt-3 text-4xl font-extrabold tracking-tight text-white">
            {formatInr(totalTripCost)}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Before operator margin and applicable GST
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="text-xs text-slate-400">Cost per km</div>
              <div className="mt-1 text-xl font-bold text-emerald-400">
                ₹{costPerKm.toFixed(2)}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="text-xs text-slate-400">Cost per seat</div>
              <div className="mt-1 text-xl font-bold text-emerald-400">
                {formatInr(costPerSeat)}
              </div>
            </div>
          </div>

          <dl className="mt-6 space-y-2.5 border-t border-slate-800 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-400">Fuel ({fuelLitres.toFixed(1)} L)</dt>
              <dd className="font-semibold">{formatInr(fuelCost)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Driver batta ({inputs.driverDays} days)</dt>
              <dd className="font-semibold">{formatInr(driverBattaTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Night halt</dt>
              <dd className="font-semibold">{formatInr(inputs.nightHalt)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Tolls &amp; parking</dt>
              <dd className="font-semibold">{formatInr(inputs.tolls + inputs.parking)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">State permits &amp; taxes</dt>
              <dd className="font-semibold">{formatInr(inputs.permits)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Vehicle running allowance</dt>
              <dd className="font-semibold">{formatInr(vehicleRunningCost)}</dd>
            </div>
          </dl>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="mt-7 w-full rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
        >
          {copied ? 'Summary copied!' : 'Copy cost breakdown'}
        </button>
      </div>
    </div>
  );
}
