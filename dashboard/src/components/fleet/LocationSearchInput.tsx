'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MarkerPin01, SearchLg } from '@untitledui/icons';

export interface GeoCoordinates {
  lat: number;
  lng: number;
}

interface SearchSuggestion {
  id: string;
  label: string;
  sublabel: string;
  lat: number;
  lng: number;
}

interface LocationSearchInputProps {
  label: string;
  placeholder?: string;
  value: string;
  coordinates?: GeoCoordinates | null;
  onChangeText: (text: string) => void;
  onSelectLocation: (label: string, coords: GeoCoordinates) => void;
  required?: boolean;
}

export function LocationSearchInput({
  label,
  placeholder,
  value,
  coordinates,
  onChangeText,
  onSelectLocation,
  required,
}: LocationSearchInputProps) {
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchLocations = async (query: string) => {
    const q = query.trim();
    if (q.length < 3) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    setIsSearching(true);
    try {
      const res = await fetch(
        `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6`
      );
      if (res.ok) {
        const data = (await res.json()) as {
          features?: Array<{
            geometry?: { coordinates?: [number, number] };
            properties?: {
              osm_id?: number;
              name?: string;
              street?: string;
              city?: string;
              state?: string;
              country?: string;
            };
          }>;
        };
        const items: SearchSuggestion[] = (data.features || [])
          .filter((f) => f.geometry?.coordinates && f.geometry.coordinates.length >= 2)
          .map((f, idx) => {
            const [lng, lat] = f.geometry!.coordinates!;
            const p = f.properties || {};
            const primary = p.name || p.street || p.city || q;
            const secondaryParts = [p.street !== primary ? p.street : '', p.city, p.state, p.country].filter(Boolean);
            const sublabel = secondaryParts.join(', ');
            const fullLabel = p.city && !primary.includes(p.city) ? `${primary}, ${p.city}` : primary;
            return {
              id: `${p.osm_id || idx}-${lat}-${lng}`,
              label: fullLabel,
              sublabel: sublabel || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
              lat,
              lng,
            };
          });
        setSuggestions(items);
        setIsOpen(items.length > 0);
        return;
      }
    } catch {
      // fallback to Nominatim below
    } finally {
      setIsSearching(false);
    }

    try {
      setIsSearching(true);
      const nomRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=5`
      );
      if (nomRes.ok) {
        const nomData = (await nomRes.json()) as Array<{
          place_id: number;
          display_name: string;
          lat: string;
          lon: string;
        }>;
        const items: SearchSuggestion[] = nomData.map((d) => {
          const parts = d.display_name.split(',').map((s) => s.trim());
          return {
            id: String(d.place_id),
            label: parts.slice(0, 2).join(', '),
            sublabel: parts.slice(2).join(', '),
            lat: Number(d.lat),
            lng: Number(d.lon),
          };
        });
        setSuggestions(items);
        setIsOpen(items.length > 0);
      }
    } catch {
      // ignore network error
    } finally {
      setIsSearching(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    onChangeText(nextVal);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      searchLocations(nextVal);
    }, 350);
  };

  return (
    <div ref={containerRef} className="relative flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </label>

      <div className="relative flex items-center">
        <SearchLg className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true);
          }}
          placeholder={placeholder}
          required={required}
          className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 shadow-xs transition-all placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        {isSearching && (
          <span className="absolute right-3 text-[11px] font-medium text-emerald-600">
            Searching...
          </span>
        )}
      </div>

      {coordinates && (
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
          <MarkerPin01 className="h-3.5 w-3.5" />
          <span className="font-mono">
            {coordinates.lat.toFixed(5)}, {coordinates.lng.toFixed(5)}
          </span>
        </div>
      )}

      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-[68px] right-0 left-0 z-50 max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          {suggestions.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                onSelectLocation(s.label, { lat: s.lat, lng: s.lng });
                setIsOpen(false);
              }}
              className="flex w-full items-start justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer"
            >
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                  {s.label}
                </div>
                <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {s.sublabel}
                </div>
              </div>
              <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {s.lat.toFixed(3)}, {s.lng.toFixed(3)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
