import { taiwanCountyPaths } from "../data/taiwanCountyPaths";

const mapDataUrl = "https://data.gov.tw/dataset/7442";
const mapLicenseUrl = "https://data.gov.tw/license";

const targetCountyClass = Object.freeze({
  桃園市: "is-taoyuan",
  新竹縣: "is-hsinchu-county",
  新竹市: "is-hsinchu-city",
});

const markerPoints = Object.freeze({
  taoyuan: [259, 97],
  hsinchuCounty: [243, 136],
  hsinchuCity: [217, 120],
});

function MapMarker({ className, label, line, point, textAnchor = "start", textX, textY }) {
  return (
    <g className={`taiwan-map__marker ${className}`}>
      <polyline points={line} />
      <circle cx={point[0]} cy={point[1]} r="6" />
      <circle className="taiwan-map__marker-core" cx={point[0]} cy={point[1]} r="2.25" />
      <text textAnchor={textAnchor} x={textX} y={textY}>{label}</text>
    </g>
  );
}

export function TaiwanLocationMap({ labels }) {
  return (
    <figure className="taiwan-map-frame">
      <svg
        aria-label={labels.aria}
        className="taiwan-location-map"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        viewBox="0 0 560 640"
      >
        <title>{labels.aria}</title>
        <g aria-hidden="true" className="taiwan-map__counties">
          {taiwanCountyPaths.map((county) => (
            <path
              className={targetCountyClass[county.name] ?? undefined}
              d={county.d}
              key={county.name}
            />
          ))}
        </g>

        <g aria-hidden="true" className="taiwan-map__markers">
          <MapMarker
            className="is-taoyuan"
            label={labels.taoyuan}
            line="259,97 344,72 410,72"
            point={markerPoints.taoyuan}
            textX="420"
            textY="77"
          />
          <MapMarker
            className="is-hsinchu-city"
            label={labels.hsinchuCity}
            line="217,120 164,151 120,151"
            point={markerPoints.hsinchuCity}
            textAnchor="end"
            textX="110"
            textY="156"
          />
          <MapMarker
            className="is-hsinchu-county"
            label={labels.hsinchuCounty}
            line="243,136 344,177 410,177"
            point={markerPoints.hsinchuCounty}
            textX="420"
            textY="182"
          />
        </g>
      </svg>
      <figcaption>
        <details className="taiwan-map-attribution">
          <summary>{labels.source}</summary>
          <p>
            <span>{labels.sourceAgency}</span>
            <span> · </span>
            <a href={mapDataUrl} rel="noreferrer" target="_blank">{labels.sourceDataset}</a>
            <span> · </span>
            <a href={mapLicenseUrl} rel="noreferrer" target="_blank">{labels.sourceLicense}</a>
          </p>
        </details>
      </figcaption>
    </figure>
  );
}
