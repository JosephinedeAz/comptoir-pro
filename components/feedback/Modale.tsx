'use client';

import { useEffect, useRef, useId } from 'react';
import { createPortal } from 'react-dom';

interface Props {
  onFermer: () => void;
  'aria-labelledby'?: string;
  children: React.ReactNode;
}

export default function Modale({ onFermer, 'aria-labelledby': labelledby, children }: Props) {
  const voileRef = useRef<HTMLDivElement>(null);
  const origineRef = useRef<Element | null>(null);

  // Mémorise l'élément qui avait le focus à l'ouverture
  useEffect(() => {
    origineRef.current = document.activeElement;
    return () => {
      (origineRef.current as HTMLElement | null)?.focus();
    };
  }, []);

  // Bloc scroll + Échap
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onFermer();
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [onFermer]);

  // Piège le focus dans la modale
  useEffect(() => {
    const el = voileRef.current;
    if (!el) return;
    const focusables = el.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length) focusables[0].focus();

    function handleTab(e: KeyboardEvent) {
      if (e.key !== 'Tab' || !focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', handleTab);
    return () => document.removeEventListener('keydown', handleTab);
  }, []);

  const content = (
    <div
      ref={voileRef}
      className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in"
      style={{ background: 'rgba(24,16,41,0.55)' }}
      onClick={e => { if (e.target === e.currentTarget) onFermer(); }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledby}
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(content, document.body);
}
