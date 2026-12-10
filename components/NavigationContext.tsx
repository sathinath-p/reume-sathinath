"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export const ROUTE_ORDER = [
  "/",
  "/about",
  "/background",
  "/services",
  "/work",
  "/testimonials",
  "/contact",
] as const;

type NavigationContextValue = {
  activePath: string;
  direction: 1 | -1;
  transitionKey: number;
  navigateTo: (path: string, explicitDirection?: 1 | -1) => void;
  currentIndex: number;
  totalRoutes: number;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

function getRouteIndex(path: string): number {
  const idx = ROUTE_ORDER.indexOf(path as (typeof ROUTE_ORDER)[number]);
  return idx === -1 ? 0 : idx;
}

function canScrollElement(el: HTMLElement | null, deltaY: number): boolean {
  let node = el;
  while (node && node !== document.body) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable =
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight + 24;

    if (isScrollable) {
      if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 4) {
        return true;
      }
      if (deltaY < 0 && node.scrollTop > 4) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export function NavigationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [pendingNav, setPendingNav] = useState<{ from: string; to: string } | null>(
    null,
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const [transitionKey, setTransitionKey] = useState<number>(0);

  const activePath =
    pendingNav && pendingNav.from === pathname ? pendingNav.to : pathname;

  const lastNavTimeRef = useRef<number>(0);
  const prevPathnameRef = useRef<string>(pathname);
  const wheelAccumRef = useRef<number>(0);
  const wheelResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartTargetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    ROUTE_ORDER.forEach((route) => {
      router.prefetch(route);
    });
  }, [router]);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      const prevIdx = getRouteIndex(prevPathnameRef.current);
      const nextIdx = getRouteIndex(nextPath);
      prevPathnameRef.current = nextPath;
      setDirection(nextIdx >= prevIdx ? 1 : -1);
      setTransitionKey((k) => k + 1);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    prevPathnameRef.current = pathname;
  }, [pathname]);

  const navigateTo = useCallback(
    (targetPath: string, explicitDirection?: 1 | -1) => {
      const currentIdx = getRouteIndex(pathname);
      const targetIdx = getRouteIndex(targetPath);

      if (targetPath === pathname) {
        setTransitionKey((k) => k + 1);
        return;
      }

      const dir: 1 | -1 =
        explicitDirection ?? (targetIdx >= currentIdx ? 1 : -1);

      setDirection(dir);
      setPendingNav({ from: pathname, to: targetPath });
      setTransitionKey((k) => k + 1);
      lastNavTimeRef.current = Date.now();
      router.push(targetPath);
    },
    [pathname, router],
  );

  const stepRoute = useCallback(
    (dir: 1 | -1) => {
      const now = Date.now();
      if (now - lastNavTimeRef.current < 460) return;

      const currentIdx = getRouteIndex(pathname);
      const nextIdx = currentIdx + dir;
      if (nextIdx < 0 || nextIdx >= ROUTE_ORDER.length) return;

      navigateTo(ROUTE_ORDER[nextIdx], dir);
    },
    [pathname, navigateTo],
  );

  useEffect(() => {
    // Home page handles its own seamless single-scroll section transitions
    if (pathname === "/") return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;

      const target = e.target as HTMLElement | null;
      if (canScrollElement(target, e.deltaY)) {
        wheelAccumRef.current = 0;
        return;
      }

      wheelAccumRef.current += e.deltaY;
      if (wheelResetTimerRef.current) {
        clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 120);

      if (Math.abs(wheelAccumRef.current) >= 8) {
        const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        stepRoute(dir);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
      touchStartTargetRef.current = e.target as HTMLElement | null;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartYRef.current === null || e.changedTouches.length !== 1) return;
      const deltaY = touchStartYRef.current - e.changedTouches[0].clientY;
      const target = touchStartTargetRef.current;
      touchStartYRef.current = null;
      touchStartTargetRef.current = null;

      if (Math.abs(deltaY) < 45) return;
      if (canScrollElement(target, deltaY)) return;

      stepRoute(deltaY > 0 ? 1 : -1);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        stepRoute(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        stepRoute(-1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
      if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
    };
  }, [pathname, stepRoute]);

  const currentIndex = getRouteIndex(activePath);

  return (
    <NavigationContext.Provider
      value={{
        activePath,
        direction,
        transitionKey,
        navigateTo,
        currentIndex,
        totalRoutes: ROUTE_ORDER.length,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return ctx;
}
