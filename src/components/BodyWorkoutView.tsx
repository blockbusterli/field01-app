import React, { useEffect, useRef, useState } from 'react';
import { BodyZone, EXERCISES, WorkoutMode } from '../data/appData';

const ZONES: {
  id: BodyZone;
  label: string;
  overlays: string[]; // clean glowing ochre silhouette overlays directly on the bodyshape
}[] = [
  {
    id: 'arms',
    label: 'oberarme',
    overlays: ['top-[29%] left-[21%] w-[14%] h-[16%] rounded-full', 'top-[29%] right-[21%] w-[14%] h-[16%] rounded-full']
  },
  {
    id: 'shoulders',
    label: 'schultern',
    overlays: ['top-[21%] left-[24%] w-[16%] h-[9%] rounded-full', 'top-[21%] right-[24%] w-[16%] h-[9%] rounded-full']
  },
  {
    id: 'chest',
    label: 'brust',
    overlays: ['top-[25%] left-[36%] w-[28%] h-[11%] rounded-xl']
  },
  {
    id: 'core',
    label: 'bauch',
    overlays: ['top-[36%] left-[37%] w-[26%] h-[14%] rounded-xl']
  },
  {
    id: 'legs',
    label: 'beine',
    overlays: ['top-[53%] left-[34%] w-[15%] h-[24%] rounded-full', 'top-[53%] right-[34%] w-[15%] h-[24%] rounded-full']
  }
];

export const BodyWorkoutView: React.FC = () => {
  const [zone, setZone] = useState<BodyZone>('arms');
  const [mode, setMode] = useState<WorkoutMode>('home');
  const [selectedId, setSelectedId] = useState<string>('ex_h1');
  const [restSec, setRestSec] = useState<number>(60);
  const [timerOn, setTimerOn] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const filtered = EXERCISES.filter((e) => e.zone === zone && e.mode === mode);
  const active = filtered.find((e) => e.id === selectedId) || filtered[0];

  useEffect(() => {
    if (active && !timerOn) {
      setRestSec(active.restSec);
    }
  }, [active, timerOn]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const toggleTimer = () => {
    if (timerOn) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setTimerOn(false);
      setRestSec(active?.restSec ?? 60);
      return;
    }
    setTimerOn(true);
    setRestSec(active?.restSec ?? 60);
    timerRef.current = window.setInterval(() => {
      setRestSec((prev) => {
        if (prev <= 1) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setTimerOn(false);
          return active?.restSec ?? 60;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="space-y-5">
      {/* Graphic OP-1 Bodyshape with Clean Glowing Muscle Highlight Zones (No Pin Dots!) */}
      <div className="te-oled rounded-2xl p-4">
        <div className="flex items-center justify-between text-[11px] font-mono lowercase mb-3">
          <span className="text-[#7cb3e0]">bodyshape // muskelgruppe</span>
          <span className="text-[#d1973b]">{mode === 'home' ? '2 kurzhanteln' : 'gym'}</span>
        </div>

        <div className="grid grid-cols-12 gap-3 items-center">
          <div className="col-span-6 relative flex justify-center items-center py-1">
            <div className="relative w-36 h-48">
              <img
                src="./assets/bodyshape.png"
                alt="OP-1 Bodyshape"
                className="w-full h-full object-contain select-none pointer-events-none"
              />
              {/* Clean translucent Ochre Muscle Zone Highlights directly on the body */}
              {ZONES.map((z) =>
                z.overlays.map((cls, idx) => (
                  <button
                    key={`${z.id}-${idx}`}
                    onClick={() => setZone(z.id)}
                    aria-label={z.label}
                    className={`absolute transition ${cls} ${
                      zone === z.id
                        ? 'bg-[#d1973b] blur-[3px] body-zone-active'
                        : 'bg-transparent hover:bg-[#7cb3e0]/20'
                    }`}
                  />
                ))
              )}
            </div>
          </div>

          <div className="col-span-6 space-y-1.5 font-mono text-xs lowercase">
            <div className="grid grid-cols-2 gap-1.5 pb-1.5">
              <button
                onClick={() => setMode('home')}
                className={`py-1.5 rounded-lg transition ${
                  mode === 'home'
                    ? 'bg-[#d1973b] text-[#0b1320] font-semibold'
                    : 'border border-white/10 text-[#7c8ca3]'
                }`}
              >
                zuhause
              </button>
              <button
                onClick={() => setMode('gym')}
                className={`py-1.5 rounded-lg transition ${
                  mode === 'gym'
                    ? 'bg-[#d1973b] text-[#0b1320] font-semibold'
                    : 'border border-white/10 text-[#7c8ca3]'
                }`}
              >
                gym
              </button>
            </div>
            {ZONES.map((z) => (
              <button
                key={z.id}
                onClick={() => setZone(z.id)}
                className={`w-full py-1.5 px-2.5 rounded-lg text-left flex items-center justify-between transition ${
                  zone === z.id
                    ? 'bg-[#17263d] text-white border border-[#d1973b]/60'
                    : 'border border-white/10 text-[#7c8ca3] hover:text-white'
                }`}
              >
                <span>{z.label}</span>
                <span className={zone === z.id ? 'text-[#d1973b]' : 'text-[#394b66]'}>●</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Directly Embedded In-App Fitness Video Player + Rest Timer */}
      {active && (
        <div className="te-oled rounded-2xl overflow-hidden">
          <div className="aspect-video w-full bg-[#070b12]">
            <iframe
              key={active.youtubeId}
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
              title={active.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="p-4 space-y-3">
            <div>
              <div className="text-[11px] font-mono lowercase text-[#7cb3e0]">
                {active.equip} · {active.sets}
              </div>
              <h3 className="text-base font-medium text-white mt-0.5">{active.name}</h3>
            </div>
            <p className="text-xs text-[#9eb0c7] leading-relaxed">{active.cue}</p>

            <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-xs">
              <span className="text-[#7c8ca3]">
                pause <strong className="text-white text-sm ml-1 tabular-nums">{restSec}s</strong>
              </span>
              <button
                onClick={toggleTimer}
                className={`px-4 py-2 rounded-xl lowercase transition ${
                  timerOn
                    ? 'border border-white/15 text-white'
                    : 'bg-[#d1973b] text-[#0b1320] font-semibold'
                }`}
              >
                {timerOn ? 'stopp' : 'satz fertig'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Flat Hairline Exercise Selector */}
      <div className="divide-y divide-white/10 border-y border-white/10">
        {filtered.map((ex) => (
          <button
            key={ex.id}
            onClick={() => setSelectedId(ex.id)}
            className="w-full py-3 flex items-center justify-between text-left transition"
          >
            <div>
              <div className={`text-sm ${ex.id === active?.id ? 'text-[#d1973b] font-medium' : 'text-white'}`}>
                {ex.name}
              </div>
              <div className="text-[11px] font-mono text-[#7c8ca3]">{ex.equip} · {ex.sets}</div>
            </div>
            <span className="text-xs font-mono text-[#7cb3e0]">{ex.id === active?.id ? '● aktiv' : '▶'}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
