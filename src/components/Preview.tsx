'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// A cover image that follows the pointer over index rows carrying `data-preview`.
// It is decoration for mouse users: the same image is at the top of the page the row links to.
export function Preview() {
  const box = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Following a row's link fires no pointer or scroll event, so hide the cover on arrival.
  useEffect(() => box.current?.removeAttribute('data-on'), [pathname]);

  useEffect(() => {
    const element = box.current;
    const image = element?.querySelector('img');
    if (!element || !image || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const move = (event: PointerEvent) => {
      const row = (event.target as Element).closest<HTMLElement>('[data-preview]');
      const src = row?.dataset.preview;
      if (src) {
        if (image.getAttribute('src') !== src) image.src = src;
        // Below and to the right of the pointer, kept inside the window.
        const x = Math.min(event.clientX + 24, innerWidth - element.offsetWidth - 16);
        const y = Math.min(event.clientY + 24, innerHeight - element.offsetHeight - 16);
        element.style.translate = `${x}px ${y}px`;
      }
      element.toggleAttribute('data-on', Boolean(src));
    };
    const hide = () => element.removeAttribute('data-on');

    document.addEventListener('pointermove', move);
    document.addEventListener('scroll', hide, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    addEventListener('blur', hide);
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('scroll', hide);
      document.documentElement.removeEventListener('pointerleave', hide);
      removeEventListener('blur', hide);
    };
  }, []);

  return (
    <div ref={box} className="preview paper" aria-hidden="true">
      {/* It starts as a one-pixel blank, because an <img> must have a src. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" />
    </div>
  );
}
