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

export function LocationDiagram({ labels }) {
  return (
    <svg aria-label={labels.aria} className="location-diagram" role="img" viewBox="0 0 520 430">
      <path
        d="M221 28c55 21 111 61 136 114 19 40 9 81 35 120 18 27 34 49 26 86-11 47-56 68-100 57-41-10-62-46-102-61-38-14-84-2-111-34-31-36-7-79 15-113 23-36 25-80 54-118 13-17 27-35 47-51Z"
        fill="#e7ddc9"
        stroke="#cbbd9f"
        strokeWidth="2"
      />
      <path d="M174 84c48 37 95 72 105 132 7 42-4 89 29 128" fill="none" stroke="#f7f1e7" strokeWidth="5" />
      <path d="M117 208c66-7 122 1 168 37 36 28 61 49 116 50" fill="none" stroke="#f7f1e7" strokeWidth="5" />
      <g className="map-point map-point--north">
        <circle cx="290" cy="161" r="9" />
        <path d="M299 161h89" />
        <text x="398" y="166">{labels.hsinchuCounty}</text>
      </g>
      <g className="map-point map-point--center">
        <circle cx="229" cy="227" r="9" />
        <path d="M220 227h-98" />
        <text textAnchor="end" x="112" y="232">{labels.hsinchuCity}</text>
      </g>
      <g className="map-point map-point--south">
        <circle cx="299" cy="299" r="9" />
        <path d="M308 299h80" />
        <text x="398" y="304">{labels.taoyuan}</text>
      </g>
    </svg>
  );
}
