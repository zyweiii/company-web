export function ArrowIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 28 18">
      <path d="M1 9h24M18 2l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
export function MenuIcon({ open = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      {open ? (
        <>
          <path d="M7 7l18 18M25 7 7 25" fill="none" stroke="currentColor" strokeWidth="1.7" />
        </>
      ) : (
        <>
          <path d="M4 8h24M4 16h24M4 24h24" fill="none" stroke="currentColor" strokeWidth="1.7" />
        </>
      )}
    </svg>
  );
}

export function BowlIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 180 120">
      <path d="M20 50h112c-5 35-26 54-56 54S25 85 20 50Z" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M34 64c19 8 60 9 84 0M55 104h44M84 45l68-34M91 51l68-34" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M53 44c8-10 18-10 27 0 9 9 20 9 30 0" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
