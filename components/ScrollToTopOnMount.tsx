'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { getLenis } from '@/components/SmoothScroll';

export default function ScrollToTopOnMount() {
  const pathname = usePathname();

  useEffect(() => {
    // Disable scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    // Immediately scroll to top without animation (through Lenis too, so its own position resets with the page)
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}
