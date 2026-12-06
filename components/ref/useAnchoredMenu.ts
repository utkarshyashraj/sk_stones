'use client';

import { useEffect, useRef, useState } from 'react';

/** Where an anchored menu sits, in viewport px (it is position: fixed). */
export type MenuPos = { top?: number; bottom?: number; left?: number; right?: number };

/**
 * A small menu opened from a link (the header "Call Us Now", the floating WhatsApp button). The link keeps
 * its own href, so without JavaScript it still works as a direct call/chat. With JS a click opens the menu
 * instead, placed by `place` from the link's on-screen box. Closes on an outside tap, scroll, resize or
 * Escape (which returns focus to the link). Keyboard users land on the first item; mouse users keep focus
 * on the link, so no focus ring flashes.
 */
export function useAnchoredMenu(place: (r: DOMRect) => MenuPos) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ pos: MenuPos; keyboard: boolean } | null>(null);

  useEffect(() => {
    if (!state) return;
    if (state.keyboard) menuRef.current?.querySelector<HTMLElement>('a')?.focus();
    const close = (e: Event) => {
      if (e instanceof PointerEvent) {
        const t = e.target as Node;
        if (menuRef.current?.contains(t) || anchorRef.current?.contains(t)) return;
      }
      setState(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setState(null);
      anchorRef.current?.focus();
    };
    document.addEventListener('pointerdown', close);
    window.addEventListener('scroll', close, { passive: true });
    window.addEventListener('resize', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', close);
      window.removeEventListener('scroll', close);
      window.removeEventListener('resize', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [state]);

  const toggle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (state) return setState(null);
    setState({ pos: place(e.currentTarget.getBoundingClientRect()), keyboard: e.detail === 0 });
  };

  return { anchorRef, menuRef, open: Boolean(state), pos: state?.pos, toggle, close: () => setState(null) };
}
