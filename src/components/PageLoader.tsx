import { useEffect, useState } from 'react';

const GREETINGS = [
  'Hello',
  'Ẹ káàbọ̀',
  'Sannu',
  'Ndewo',
  'Bonjour',
  'Hola',
  'こんにちは',
  'Hallå',
];

export function PageLoader() {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (done) return;

    const interval = window.setInterval(() => {
      setIndex((prev) => {
        if (prev >= GREETINGS.length - 1) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 140);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, GREETINGS.length * 140 + 140);

    const doneTimer = window.setTimeout(() => {
      setDone(true);
    }, GREETINGS.length * 140 + 540);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-page)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'pointer-events-none -translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="flex items-center gap-3 font-sans text-2xl font-medium tracking-tight text-[var(--text-heading)] sm:text-3xl">
        <span className="inline-block h-2 w-2 rounded-full bg-[var(--text-heading)]" />
        <span>{GREETINGS[index]}</span>
      </div>
    </div>
  );
}
