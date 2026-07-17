export function BrandMark({ className = "", title }) {
  return (
    <img
      alt={title ?? ""}
      aria-hidden={title ? undefined : "true"}
      className={className}
      decoding="async"
      draggable="false"
      src="/assets/brand-media/guochen-logo-mark.png"
    />
  );
}
