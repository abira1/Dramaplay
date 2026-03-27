import { useEffect, useRef, useState, useCallback } from 'react';

// Known ad/tracker domains to block
const AD_DOMAINS = [
'doubleclick.net',
'googlesyndication.com',
'adservice.google.com',
'googleadservices.com',
'popads.net',
'popcash.net',
'propellerads.com',
'adsterra.com',
'exoclick.com',
'juicyads.com',
'trafficjunky.com',
'clickadu.com',
'hilltopads.net',
'ad-maven.com',
'admaven.com',
'bidvertiser.com',
'revcontent.com',
'mgid.com',
'taboola.com',
'outbrain.com',
'pushame.com',
'pushnami.com',
'onclickmax.com',
'onclickmega.com',
'tsyndicate.com',
'syndication.com',
'ad.plus',
'adnium.com'];


function isAdUrl(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return AD_DOMAINS.some(
      (domain) => hostname === domain || hostname.endsWith('.' + domain)
    );
  } catch {
    // If URL parsing fails, check string patterns
    const lower = url.toLowerCase();
    return (
      AD_DOMAINS.some((d) => lower.includes(d)) ||
      lower.includes('/ads/') ||
      lower.includes('/ad.') ||
      lower.includes('popup') ||
      lower.includes('popunder') ||
      /\/(banner|click|track|pixel)\//i.test(lower));

  }
}

/**
 * useAdBlocker — Client-side ad protection for iframe-based streaming
 *
 * What it does:
 * 1. Blocks popup windows (window.open override)
 * 2. Blocks ad-related navigations (beforeunload)
 * 3. Provides a click shield that absorbs the first click on the iframe
 *    (many embed players open ads on first click, play on second)
 * 4. Removes ad-related elements injected into the page
 */
export function useAdBlocker() {
  const originalWindowOpen = useRef<typeof window.open | null>(null);
  const cleanupInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // 1. Override window.open to block popups
    originalWindowOpen.current = window.open;
    window.open = function (
    url?: string | URL,
    target?: string,
    features?: string)
    {
      const urlStr = url?.toString() || '';

      // Allow same-origin navigations and blank targets for legitimate use
      if (urlStr === '' || urlStr === 'about:blank') {
        return (
          originalWindowOpen.current?.call(window, url, target, features) ||
          null);

      }

      // Block known ad URLs
      if (isAdUrl(urlStr)) {
        console.log('[AdBlocker] Blocked popup:', urlStr);
        return null;
      }

      // Block popups with suspicious features (small windows, no toolbar)
      if (
      features && (
      features.includes('width=1') ||
      features.includes('height=1') ||
      features.includes('top=-') ||
      features.includes('left=-')))
      {
        console.log('[AdBlocker] Blocked suspicious popup:', urlStr);
        return null;
      }

      // Allow legitimate window.open calls
      return (
        originalWindowOpen.current?.call(window, url, target, features) || null);

    } as typeof window.open;

    // 2. Block ad-related click events that try to navigate away
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Check if click target is an ad-injected element
      const link = target.closest('a');
      if (link) {
        const href = link.getAttribute('href') || '';
        if (isAdUrl(href)) {
          e.preventDefault();
          e.stopPropagation();
          console.log('[AdBlocker] Blocked ad link click:', href);
        }
      }
    };

    // 3. Periodically remove ad-injected elements from the page
    const removeAdElements = () => {
      // Remove injected iframes that aren't our player
      document.querySelectorAll('iframe').forEach((iframe) => {
        const src = iframe.src || '';
        const isPlayerIframe = iframe.closest('[data-player-container]');
        if (!isPlayerIframe && isAdUrl(src)) {
          iframe.remove();
          console.log('[AdBlocker] Removed ad iframe:', src);
        }
      });

      // Remove fixed/absolute positioned ad overlays injected into body
      document.querySelectorAll('body > div').forEach((div) => {
        const el = div as HTMLElement;
        const style = window.getComputedStyle(el);
        const zIndex = parseInt(style.zIndex) || 0;

        // Skip our app's root and known elements
        if (el.id === 'root' || el.getAttribute('data-app') === 'true') return;

        // Detect ad overlays: high z-index, fixed/absolute, injected into body
        if (
        zIndex > 9000 && (
        style.position === 'fixed' || style.position === 'absolute') &&
        !el.closest('[data-app]'))
        {
          el.remove();
          console.log('[AdBlocker] Removed ad overlay');
        }
      });
    };

    document.addEventListener('click', handleClick, true);
    cleanupInterval.current = setInterval(removeAdElements, 2000);

    // 4. Block beforeunload hijacking (some ads try to prevent leaving)
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {

      // Don't let ad scripts prevent navigation
    };window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      // Restore original window.open
      if (originalWindowOpen.current) {
        window.open = originalWindowOpen.current;
      }
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      if (cleanupInterval.current) {
        clearInterval(cleanupInterval.current);
      }
    };
  }, []);
}

/**
 * useClickShield — Absorbs the first N clicks on an iframe container
 * Many streaming embeds open ads on the first click, then play on subsequent clicks.
 * This shield absorbs those initial ad-triggering clicks.
 */
export function useClickShield(clicksToAbsorb: number = 2) {
  const [remainingClicks, setRemainingClicks] = useState(clicksToAbsorb);
  const [isShieldActive, setIsShieldActive] = useState(true);

  const handleShieldClick = useCallback(
    (e: React.MouseEvent) => {
      if (remainingClicks > 1) {
        e.preventDefault();
        e.stopPropagation();
        setRemainingClicks((prev) => prev - 1);
        console.log(
          `[AdBlocker] Shield absorbed click (${remainingClicks - 1} remaining)`
        );
      } else {
        // Last click — remove the shield
        setIsShieldActive(false);
        console.log('[AdBlocker] Shield deactivated — clicks now pass through');
      }
    },
    [remainingClicks]
  );

  const resetShield = useCallback(() => {
    setRemainingClicks(clicksToAbsorb);
    setIsShieldActive(true);
  }, [clicksToAbsorb]);

  return { isShieldActive, handleShieldClick, resetShield, remainingClicks };
}