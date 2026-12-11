import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { RunRecord } from '../data/appData';

export interface RunningShoe {
  id: string;
  brand: string;
  model: string;
  kmLogged: number;
  maxKm: number;
}

interface Props {
  history: RunRecord[];
  shoes: RunningShoe[];
  activeShoeId: string;
  onSelectShoe: (id: string) => void;
  onAddShoe: (brand: string, model: string, maxKm: number, startKm: number) => void;
  onSaveRun: (run: RunRecord, addedSteps: number, shoeId: string) => void;
}

function haversineKm(a: [number, number], b: [number, number]): number {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLon = ((b[1] - a[1]) * Math.PI) / 180;
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatPace(secPerKm: number): string {
  if (!Number.isFinite(secPerKm) || secPerKm <= 0 || secPerKm > 1800) return '--:--';
  const m = Math.floor(secPerKm / 60);
  const s = Math.round(secPerKm % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

const SHOE_PRESETS = [
  ['Nike', 'Vomero 18'],
  ['Nike', 'Pegasus 41'],
  ['On', 'Cloudmonster 2'],
  ['Asics', 'Novablast 5'],
  ['Hoka', 'Clifton 9']
];

export const RunTracker: React.FC<Props> = ({
  history,
  shoes,
  activeShoeId,
  onSelectShoe,
  onAddShoe,
  onSaveRun
}) => {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const polylineRef = useRef<L.Polyline | null>(null);
  const markerRef = useRef<L.CircleMarker | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const pausedRef = useRef<boolean>(false);

  const [status, setStatus] = useState<'idle' | 'running' | 'paused'>('idle');
  const [simMode, setSimMode] = useState(false);
  const [gpsBadge, setGpsBadge] = useState('bereit');
  const [coords, setCoords] = useState<[number, number][]>([]);
  const [distKm, setDistKm] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  // Shoe modal state
  const [shoeModal, setShoeModal] = useState(false);
  const [newBrand, setNewBrand] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newStartKm, setNewStartKm] = useState('0');
  const [newMaxKm, setNewMaxKm] = useState('600');

  useEffect(() => {
    pausedRef.current = status === 'paused';
  }, [status]);

  // Initialize Leaflet OpenStreetMap
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;
    const startCenter: [number, number] = [47.0502, 8.3093];
    const map = L.map(mapElRef.current, {
      center: startCenter,
      zoom: 15,
      zoomControl: false,
      attributionControl: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    polylineRef.current = L.polyline([], {
      color: '#d1973b',
      weight: 4,
      opacity: 0.95
    }).addTo(map);

    markerRef.current = L.circleMarker(startCenter, {
      radius: 6,
      color: '#070b12',
      weight: 2,
      fillColor: '#d1973b',
      fillOpacity: 1
    }).addTo(map);

    mapRef.current = map;

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const c: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          map.setView(c, 16);
          markerRef.current?.setLatLng(c);
        },
        () => {},
        { enableHighAccuracy: true, timeout: 4000 }
      );
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!coords.length || !mapRef.current) return;
    polylineRef.current?.setLatLngs(coords);
    const last = coords[coords.length - 1];
    markerRef.current?.setLatLng(last);
    mapRef.current.panTo(last, { animate: true });
  }, [coords]);

  const stopAllTimers = () => {
    if (watchIdRef.current !== null && 'geolocation' in navigator) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => stopAllTimers(), []);

  const startRun = (useSimulation: boolean) => {
    stopAllTimers();
    setSimMode(useSimulation);
    setCoords([]);
    setDistKm(0);
    setDurationSec(0);
    setStatus('running');
    pausedRef.current = false;

    if (useSimulation) {
      setGpsBadge('demo läuft');
      const simRoute: [number, number][] = [
        [47.0502, 8.3093],
        [47.0510, 8.3106],
        [47.0519, 8.3122],
        [47.0528, 8.3136],
        [47.0537, 8.3150],
        [47.0545, 8.3168],
        [47.0536, 8.3185],
        [47.0526, 8.3198]
      ];
      let idx = 0;
      setCoords([simRoute[0]]);
      timerRef.current = window.setInterval(() => {
        if (pausedRef.current) return;
        setDurationSec((s) => s + 1);
        setDistKm((d) => d + 0.0031);
        idx++;
        if (idx % 3 === 0) {
          const nextPt = simRoute[Math.min(simRoute.length - 1, Math.floor(idx / 3))];
          setCoords((prev) => [...prev, nextPt]);
        }
      }, 1000);
      return;
    }

    // Automatic GPS start when user taps "run starten"
    setGpsBadge('läuft · auto-gps');
    timerRef.current = window.setInterval(() => {
      if (pausedRef.current) return;
      setDurationSec((s) => s + 1);
    }, 1000);

    if ('geolocation' in navigator) {
      watchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          if (pausedRef.current) return;
          const next: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          setCoords((prev) => {
            if (prev.length > 0) {
              const delta = haversineKm(prev[prev.length - 1], next);
              if (delta > 0.003 && delta < 0.5) {
                setDistKm((d) => d + delta);
                return [...prev, next];
              }
              return prev;
            }
            return [next];
          });
        },
        () => {
          setGpsBadge('gps wartet / freigeben');
        },
        { enableHighAccuracy: true, maximumAge: 1000 }
      );
    } else {
      setGpsBadge('kein gps verfügbar');
    }
  };

  const togglePause = () => {
    if (status === 'running') {
      setStatus('paused');
      setGpsBadge('pausiert');
    } else if (status === 'paused') {
      setStatus('running');
      setGpsBadge(simMode ? 'demo läuft' : 'läuft · auto-gps');
    }
  };

  const finishRun = () => {
    stopAllTimers();
    setStatus('idle');
    setGpsBadge('gespeichert');
    if (distKm >= 0.05 && durationSec >= 5) {
      const pace = durationSec / distKm;
      const speed = distKm / (durationSec / 3600);
      const now = new Date();
      const dateStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}`;
      onSaveRun(
        {
          id: 'run_' + Date.now(),
          date: dateStr,
          distKm: Number(distKm.toFixed(2)),
          durationSec,
          paceSecPerKm: Math.round(pace),
          speedKmh: Number(speed.toFixed(1)),
          coords
        },
        Math.round(distKm * 1250),
        activeShoeId
      );
    }
  };

  const handleAddShoeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrand.trim() || !newModel.trim()) return;
    onAddShoe(
      newBrand.trim(),
      newModel.trim(),
      parseInt(newMaxKm, 10) || 600,
      parseFloat(newStartKm) || 0
    );
    setNewBrand('');
    setNewModel('');
    setNewStartKm('0');
    setNewMaxKm('600');
    setShoeModal(false);
  };

  const currentPaceSec = distKm > 0.02 ? durationSec / distKm : 0;
  const currentSpeed = durationSec > 0 && distKm > 0.01 ? (distKm / (durationSec / 3600)).toFixed(1) : '0.0';
  const bestPace = history.length ? Math.min(...history.map((h) => h.paceSecPerKm)) : 318;
  const maxDist = history.length ? Math.max(...history.map((h) => h.distKm)) : 5.5;
  const activeShoe = shoes.find((s) => s.id === activeShoeId) || shoes[0];
  const isFocusMode = status !== 'idle';

  return (
    <div className="space-y-4">
      {/* OpenStreetMap Live Card (Expands cleanly in Run Focus Mode!) */}
      <div className="te-oled rounded-2xl overflow-hidden">
        <div className={`relative w-full osm-navy-map transition-all ${isFocusMode ? 'h-64' : 'h-48'}`}>
          <div ref={mapElRef} className="w-full h-full z-0" />
          <div className="absolute top-3 left-3 z-[400] px-2.5 py-1 rounded-md font-mono text-[11px] lowercase bg-[#070b12]/85 text-[#7cb3e0] border border-white/10">
            openstreetmap · {gpsBadge}
          </div>
        </div>

        {/* High-Contrast OB-4 Telemetry Display */}
        {isFocusMode ? (
          <div className="p-5 space-y-4 font-mono border-t border-white/10">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-[11px] lowercase text-[#d1973b]">pace</div>
                <div className="text-4xl font-light text-white tabular-nums mt-0.5">{formatPace(currentPaceSec)}</div>
                <div className="text-[10px] text-[#7c8ca3]">min / km</div>
              </div>
              <div>
                <div className="text-[11px] lowercase text-[#7cb3e0]">distanz</div>
                <div className="text-4xl font-light text-white tabular-nums mt-0.5">{distKm.toFixed(2)}</div>
                <div className="text-[10px] text-[#7c8ca3]">kilometer</div>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#7c8ca3]">
              <span>zeit <strong className="text-white text-base ml-1 tabular-nums">{formatDuration(durationSec)}</strong></span>
              <span>tempo <strong className="text-white text-base ml-1 tabular-nums">{currentSpeed}</strong> km/h</span>
            </div>
          </div>
        ) : (
          <div className="p-4 grid grid-cols-3 gap-2 text-center font-mono border-t border-white/10">
            <div>
              <div className="text-[11px] lowercase text-[#7c8ca3]">distanz</div>
              <div className="text-lg text-white tabular-nums mt-0.5">{distKm.toFixed(2)} <span className="text-xs text-[#7c8ca3]">km</span></div>
            </div>
            <div>
              <div className="text-[11px] lowercase text-[#d1973b]">pace</div>
              <div className="text-lg text-white tabular-nums mt-0.5">{formatPace(currentPaceSec)} <span className="text-xs text-[#7c8ca3]">/km</span></div>
            </div>
            <div>
              <div className="text-[11px] lowercase text-[#7c8ca3]">tempo</div>
              <div className="text-lg text-white tabular-nums mt-0.5">{currentSpeed} <span className="text-xs text-[#7c8ca3]">km/h</span></div>
            </div>
          </div>
        )}
      </div>

      {/* One-Thumb Run Controls */}
      {isFocusMode ? (
        <div className="grid grid-cols-2 gap-3 font-mono">
          <button
            onClick={togglePause}
            className={`py-4 rounded-2xl text-sm lowercase transition ${
              status === 'paused'
                ? 'bg-[#d1973b] text-[#0b1320] font-semibold'
                : 'border border-[#d1973b]/70 text-[#d1973b] bg-[#121e31]'
            }`}
          >
            {status === 'paused' ? '▶ weiter' : '⏸ pause'}
          </button>
          <button
            onClick={finishRun}
            className="py-4 rounded-2xl text-sm lowercase border border-white/15 bg-[#121e31] text-white hover:border-[#7cb3e0] transition"
          >
            ■ beenden
          </button>
        </div>
      ) : (
        <div className="te-panel rounded-2xl p-4 space-y-3 font-mono">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] lowercase text-[#7c8ca3]">bereit zum laufen</div>
              <div className="text-sm text-white mt-0.5">
                {activeShoe ? `${activeShoe.brand} ${activeShoe.model}` : 'Laufschuh'}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => startRun(true)}
                className="px-3 py-2.5 rounded-xl text-xs lowercase border border-white/10 text-[#7c8ca3] hover:text-white transition"
              >
                demo
              </button>
              <button
                onClick={() => startRun(false)}
                className="px-5 py-2.5 rounded-xl text-xs lowercase bg-[#d1973b] text-[#0b1320] font-semibold transition"
              >
                run starten
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hide Shoe Garage & History during Focus Mode so the runner has zero distractions */}
      {!isFocusMode && (
        <>
      {/* Running Shoe Database (Schuh-Garage) */}
      <div className="te-panel rounded-2xl p-4 space-y-3 font-mono">
        <div className="flex items-center justify-between text-xs lowercase">
          <span className="text-[#d1973b]">running-schuhe</span>
          <button
            onClick={() => setShoeModal(true)}
            className="px-2.5 py-1 rounded-lg border border-white/15 text-white hover:border-[#d1973b] transition"
          >
            + schuh
          </button>
        </div>
        <div className="space-y-2">
          {shoes.map((shoe) => {
            const pct = Math.min(100, Math.round((shoe.kmLogged / shoe.maxKm) * 100));
            const isSelected = shoe.id === activeShoeId;
            return (
              <button
                key={shoe.id}
                onClick={() => onSelectShoe(shoe.id)}
                className={`w-full p-3 rounded-xl text-left space-y-1.5 transition ${
                  isSelected ? 'te-oled border-[#d1973b]/60' : 'bg-[#0e1726]/60 border border-white/5 hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white font-medium">
                    {isSelected ? '● ' : ''}{shoe.brand} {shoe.model}
                  </span>
                  <span className="text-[#7c8ca3] tabular-nums">
                    {shoe.kmLogged.toFixed(1)} / {shoe.maxKm} km
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[#162336]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: pct > 85 ? '#d1973b' : '#7cb3e0' }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Run History & Progress */}
      <div className="te-panel rounded-2xl p-4 space-y-3 font-mono">
        <div className="flex items-center justify-between text-xs lowercase">
          <span className="text-[#d1973b]">run history &amp; fortschritt</span>
          <span className="text-[#7cb3e0]">best {formatPace(bestPace)} /km</span>
        </div>
        <div className="space-y-3">
          {history.map((r) => {
            const pct = Math.min(100, Math.round((r.distKm / maxDist) * 100));
            return (
              <div key={r.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#7c8ca3]">{r.date}</span>
                  <span className="text-white tabular-nums">{r.distKm.toFixed(2)} km</span>
                  <span className="text-[#d1973b] tabular-nums">{formatPace(r.paceSecPerKm)} /km</span>
                  <span className="text-[#7c8ca3] tabular-nums">{r.speedKmh} km/h</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[#0b1320]">
                  <div className="h-full rounded-full bg-[#7cb3e0]" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
        </>
      )}

      {/* Add Running Shoe Modal */}
      {shoeModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-end sm:items-center justify-center p-4">
          <form onSubmit={handleAddShoeSubmit} className="w-full max-w-sm rounded-3xl te-panel p-5 font-mono space-y-3.5">
            <div className="flex items-center justify-between text-xs lowercase">
              <span className="text-[#d1973b]">neuen laufschuh eintragen</span>
              <button type="button" onClick={() => setShoeModal(false)} className="text-[#7c8ca3] hover:text-white">schliessen</button>
            </div>

            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {SHOE_PRESETS.map(([b, m]) => (
                <button
                  type="button"
                  key={b + m}
                  onClick={() => { setNewBrand(b); setNewModel(m); }}
                  className="px-2.5 py-1 rounded-lg te-oled hover:border-[#d1973b] text-white transition"
                >
                  {b} {m}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                value={newBrand}
                onChange={(e) => setNewBrand(e.target.value)}
                placeholder="marke (z.b. Nike)"
                className="px-3 py-2 rounded-xl te-oled text-xs text-white placeholder-[#5c6d85] focus:outline-none"
              />
              <input
                value={newModel}
                onChange={(e) => setNewModel(e.target.value)}
                placeholder="modell (z.b. Vomero)"
                className="px-3 py-2 rounded-xl te-oled text-xs text-white placeholder-[#5c6d85] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={newStartKm}
                onChange={(e) => setNewStartKm(e.target.value)}
                placeholder="bisherige km"
                className="px-3 py-2 rounded-xl te-oled text-xs text-white focus:outline-none"
              />
              <input
                type="number"
                value={newMaxKm}
                onChange={(e) => setNewMaxKm(e.target.value)}
                placeholder="ziel-max (600 km)"
                className="px-3 py-2 rounded-xl te-oled text-xs text-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#d1973b] text-[#0b1320] text-xs font-semibold lowercase"
            >
              schuh speichern
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
