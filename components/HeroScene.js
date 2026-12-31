'use client';

import { useEffect, useRef, useState } from 'react';
import { DAYS, createScene, sceneCopy } from './scene';

// The visitor plays the person in the loop: requests only leave the pile when
// they press Approve. With reduced motion, requests appear in place instead.
export default function HeroScene() {
  const canvas = useRef(null);
  const scene = useRef(null);
  const [done, setDone] = useState(0);
  const copy = sceneCopy(done);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scene.current = createScene(canvas.current, { still });
    return () => scene.current.stop();
  }, []);

  function press() {
    if (done >= DAYS.length) {
      scene.current?.reset();
      setDone(0);
      return;
    }
    scene.current?.approve(done);
    setDone(done + 1);
  }

  return (
    <div className="scene">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="scene-gate">
        <button type="button" className="scene-button" onClick={press}>
          {copy.button}
        </button>
        <p className="scene-status" aria-live="polite">
          {copy.status}
        </p>
      </div>
      <noscript>
        <style>{'.scene{display:none}'}</style>
      </noscript>
    </div>
  );
}
