import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { RunRecord } from '../data/appData';

interface Props {
  history: RunRecord[];
  onSaveRun: (run: RunRecord, addedSteps: number) => void;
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

export const RunTracker: React.FC<Props> = ({ history, onSaveRun }) => {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const polylineRef = useRef<L.Polyline | null>(null);
  const markerRef = useRef<L.CircleMarker | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const [tracking, setTracking] = useState(false);
  const [simMode, setSimMode] = useState(false);
  const [gpsStatus, setGpsStatus] = useState('bereit');
  const [coords, setCoords] = useState<[number, number][]>([]);
  const [distKm, setDistKm] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  // Initialize real OpenStreetMap Leaflet map
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;
    const startCenter: [number, number] = [47.0502, 8.3093]; // Luzern / CH default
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

    // Try centering on user's current position once
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const c: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          map.setView(c, 16);
          markerRef.current?.setLatLng(c);
        },
        () => {
          // Stay on default CH coordinates silently
        },
        { enableHighAccuracy: true, timeout: 4000 }
      );
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update polyline & marker whenever coords change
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
    setTracking(true);

    if (useSimulation) {
      setGpsStatus('demo aktiv');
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

    setGpsStatus('gps aktiv');
    timerRef.current = window.setInterval(() => {
      setDurationSec((s) => s + 1);
    }, 1000);

    if ('geolocation' in navigator) {
      watchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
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
          setGpsStatus('gps blockiert — nutze demo');
        },
        { enableHighAccuracy: true, maximumAge: 1000 }
      );
    } else {
      setGpsStatus('kein gps im browser');
    }
  };

  const finishRun = () => {
    stopAllTimers();
    setTracking(false);
    setGpsStatus('gespeichert');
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
        Math.round(distKm * 1250)
      );
    }
  };

  const currentPaceSec = distKm > 0.02 ? durationSec / distKm : 0;
  const currentSpeed = durationSec > 0 && distKm > 0.01 ? (distKm / (durationSec / 3600)).toFixed(1) : '0.0';

  const bestPace = history.length ? Math.min(...history.map((h) => h.paceSecPerKm)) : 318;
  const maxDist = history.length ? Math.max(...history.map((h) => h.distKm)) : 5.5;

  return (
    <div className="space-y-4">
      {/* Live OpenStreetMap Card */}
      <div className="te-oled rounded-2xl overflow-hidden">
        <div className="relative h-52 w-full osm-navy-map">
          <div ref={mapElRef} className="w-full h-full z-0" />
          <div className="absolute top-3 left-3 z-[400] px-2.5 py-1 rounded-md font-mono text-[11px] lowercase bg-[#070b12]/85 text-[#7cb3e0] border border-white/10">
            openstreetmap · {gpsStatus}
          </div>
        </div>

        {/* Live Telemetry */}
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
      </div>

      {/* Controls */}
      <div className="te-panel rounded-2xl p-4 flex items-center justify-between gap-3 font-mono">
        <div>
          <div className="text-[11px] lowercase text-[#7c8ca3]">laufzeit</div>
          <div className="text-xl text-white tabular-nums">{formatDuration(durationSec)}</div>
        </div>
        {!tracking ? (
          <div className="flex gap-2">
            <button
              onClick={() => startRun(true)}
              className="px-3 py-2.5 rounded-xl text-xs lowercase border border-white/10 text-[#7c8ca3] hover:text-white transition"
            >
              demo
            </button>
            <button
              onClick={() => startRun(false)}
              className="px-4 py-2.5 rounded-xl text-xs lowercase bg-[#d1973b] text-[#0b1320] font-semibold transition"
            >
              gps starten
            </button>
          </div>
        ) : (
          <button
            onClick={finishRun}
            className="px-4 py-2.5 rounded-xl text-xs lowercase bg-[#d1973b] text-[#0b1320] font-semibold transition"
          >
            {simMode ? 'demo beenden & speichern' : 'run speichern'}
          </button>
        )}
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
    </div>
  );
};
