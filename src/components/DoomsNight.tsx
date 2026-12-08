'use client';
import { useEffect } from 'react';

/** Boots the interaction engine (scroll scenes, audio, FX, countdown) once the markup is mounted. */
export default function DoomsNight() {
  useEffect(() => {
    let alive = true;
    import('@/lib/doomsNight').then((m) => { if (alive) m.initDoomsNight(); });
    return () => { alive = false; };
  }, []);
  return null;
}
