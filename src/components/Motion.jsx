import { useEffect, useLayoutEffect, useMemo, useRef } from "react";

const REVEAL_VARIANTS = new Set(["up", "fade", "left", "right", "media"]);

function joinClassNames(...values) {
  return values.filter(Boolean).join(" ");
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Reveals its content once when it enters the viewport.
 *
 * The element is visible by default, so server-rendered pages and browsers
 * without IntersectionObserver never leave content hidden.
 */
export function Reveal({
  as: Element = "div",
  children,
  className,
  delay = 0,
  rootMargin = "0px 0px -8% 0px",
  threshold = 0.12,
  variant = "up",
  style,
  ...props
}) {
  const elementRef = useRef(null);
  const safeVariant = REVEAL_VARIANTS.has(variant) ? variant : "up";
  const safeDelay = Math.min(Math.max(Number(delay) || 0, 0), 800);

  useLayoutEffect(() => {
    const element = elementRef.current;

    if (
      !element ||
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      prefersReducedMotion()
    ) {
      element?.classList.add("is-visible");
      return undefined;
    }

    // The default visible state keeps SSR and no-JS output readable. Switching
    // to the pending state in a layout effect avoids a visible backwards flash.
    element.classList.remove("is-visible");

    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        element.classList.add("is-visible");
        observer.disconnect();
      },
      { rootMargin, threshold },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return (
    <Element
      className={joinClassNames(
        "motion-reveal",
        `motion-reveal--${safeVariant}`,
        "is-visible",
        className,
      )}
      ref={elementRef}
      style={{ ...style, "--motion-delay": `${safeDelay}ms` }}
      {...props}
    >
      {children}
    </Element>
  );
}

/**
 * Counts to an integer once when visible. Screen readers receive the final
 * value through aria-label instead of every animation frame.
 */
export function CountUp({
  "aria-label": ariaLabel,
  className,
  duration = 1400,
  locale = "zh-TW",
  prefix = "",
  start = 0,
  suffix = "",
  value,
  ...props
}) {
  const elementRef = useRef(null);
  const animationFrameRef = useRef(null);
  const hasRunRef = useRef(false);
  const endValue = Number.isFinite(Number(value)) ? Math.round(Number(value)) : 0;
  const startValue = Number.isFinite(Number(start)) ? Math.round(Number(start)) : 0;
  const safeDuration = Math.min(Math.max(Number(duration) || 1400, 1200), 1600);
  const formatter = useMemo(
    () => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }),
    [locale],
  );
  const finalText = `${prefix}${formatter.format(endValue)}${suffix}`;

  useLayoutEffect(() => {
    const element = elementRef.current;

    if (!element) return undefined;

    const writeValue = (nextValue) => {
      element.textContent = `${prefix}${formatter.format(Math.round(nextValue))}${suffix}`;
    };
    const finish = () => {
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      writeValue(endValue);
    };

    // Locale/value changes after the one-time animation should update
    // immediately instead of replaying or leaving the previous formatting.
    if (
      hasRunRef.current ||
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      prefersReducedMotion()
    ) {
      finish();
      return undefined;
    }

    writeValue(startValue);

    let observer;
    let startedAt;

    const animate = (timestamp) => {
      startedAt ??= timestamp;
      const progress = Math.min((timestamp - startedAt) / safeDuration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;

      writeValue(startValue + (endValue - startValue) * easedProgress);

      if (progress < 1) {
        animationFrameRef.current = window.requestAnimationFrame(animate);
      } else {
        animationFrameRef.current = null;
        writeValue(endValue);
      }
    };

    observer = new window.IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        hasRunRef.current = true;
        observer.disconnect();
        animationFrameRef.current = window.requestAnimationFrame(animate);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.2 },
    );

    observer.observe(element);

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const handleMotionPreference = (event) => {
      if (!event.matches) return;

      hasRunRef.current = true;
      observer.disconnect();
      finish();
    };
    motionQuery?.addEventListener?.("change", handleMotionPreference);

    return () => {
      observer.disconnect();
      motionQuery?.removeEventListener?.("change", handleMotionPreference);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [endValue, formatter, prefix, safeDuration, startValue, suffix]);

  return (
    <span
      aria-label={ariaLabel ?? finalText}
      className={className}
      ref={elementRef}
      {...props}
    >
      {finalText}
    </span>
  );
}

/**
 * Applies route-level browser effects without moving keyboard focus by default.
 * Pass focusRef and focusOnNavigate only when a page-heading focus strategy is
 * intentionally desired.
 */
export function RouteEffects({
  focusOnNavigate = false,
  focusRef,
  focusSelector = "#main-content h1",
  getTitle,
  onTitleChange,
  pathname,
  scroll = true,
  title,
}) {
  const resolvedTitle = typeof getTitle === "function" ? getTitle(pathname) : title;
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    if (!scroll || typeof window === "undefined") return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, scroll]);

  useEffect(() => {
    if (typeof document === "undefined" || !resolvedTitle) return;

    document.title = resolvedTitle;
    onTitleChange?.(resolvedTitle, pathname);
  }, [onTitleChange, pathname, resolvedTitle]);

  useEffect(() => {
    const previousPathname = previousPathnameRef.current;
    previousPathnameRef.current = pathname;

    if (
      !focusOnNavigate
      || previousPathname === pathname
      || typeof window === "undefined"
    ) {
      return undefined;
    }

    const target = focusRef?.current ?? document.querySelector(focusSelector);
    if (!target) return undefined;

    const hadTabIndex = target.hasAttribute("tabindex");

    if (!hadTabIndex) target.setAttribute("tabindex", "-1");

    const animationFrame = window.requestAnimationFrame(() => {
      target.focus({ preventScroll: true });
    });

    const restoreTabIndex = () => {
      if (!hadTabIndex) target.removeAttribute("tabindex");
    };

    target.addEventListener("blur", restoreTabIndex, { once: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      target.removeEventListener("blur", restoreTabIndex);
      restoreTabIndex();
    };
  }, [focusOnNavigate, focusRef, focusSelector, pathname]);

  return null;
}
