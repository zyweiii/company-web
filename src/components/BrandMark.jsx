export function BrandMark({ className = "", title }) {
  return (
    <svg
      aria-hidden={title ? undefined : "true"}
      aria-label={title}
      className={className}
      role={title ? "img" : undefined}
      viewBox="0 0 56 56"
    >
      <path
        d="M15 35c-4.9-4.7-5.4-11.5-1.2-15.6 4.2-4.2 11-3.7 15.6 1.2-1.8 7.5-6.9 12.6-14.4 14.4Z"
        fill="currentColor"
      />
      <path
        d="M22 39c4.8-1.1 8.2-4.4 9.4-9.2M28.5 18.5 42.5 4.5M33.5 23.5l16-16M37.5 28.5l13.8-13.8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="square"
        strokeWidth="2.4"
      />
      <path
        d="M31 39c3.8-4.2 9.7-4.9 13.4-1.4 3.7 3.5 3.2 9.4-1 13.4-6.4-1.4-10.9-5.6-12.4-12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}
