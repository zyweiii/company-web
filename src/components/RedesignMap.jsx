import { taiwanCountyPaths } from "../data/taiwanCountyPaths";

const markerCoordinates = Object.freeze({
  "youzi-wenxin": [224, 121],
  "youzi-changchun": [216, 130],
  "youzi-yangmei": [252, 102],
  "zhimayouzi-zhubei": [232, 127],
  "zhimayouzi-taoyuan": [273, 84],
  "youhaoduozhi-xinfeng": [207, 111],
});

const targetCounties = new Set(["桃園市", "新竹縣", "新竹市"]);

export function RedesignMap({ activeBrand = "all", brands, compact = false, locale = "zh-TW", locations }) {
  const visibleLocations = activeBrand === "all"
    ? locations
    : locations.filter((location) => location.brandId === activeBrand);
  const mapLabel = locale === "en"
    ? "Map of Taiwan showing six restaurant locations in Hsinchu and Taoyuan"
    : "台灣地圖，標示新竹與桃園的六處營運門市";

  return (
    <figure className={`rd-map${compact ? " rd-map--compact" : ""}`}>
      <svg
        aria-label={mapLabel}
        className="rd-map__svg"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        viewBox="45 24 370 590"
      >
        <title>{mapLabel}</title>
        <g aria-hidden="true" className="rd-map__counties">
          {taiwanCountyPaths.map((county) => (
            <path
              className={targetCounties.has(county.name) ? "is-service-area" : undefined}
              d={county.d}
              key={county.name}
            />
          ))}
        </g>

        <g aria-hidden="true" className="rd-map__place-labels">
          <path d="M277 85h29" />
          <text x="311" y="89">{locale === "en" ? "Taoyuan" : "桃園"}</text>
          <path d="M205 132h-28" />
          <text textAnchor="end" x="171" y="136">{locale === "en" ? "Hsinchu" : "新竹"}</text>
        </g>

        <g className="rd-map__markers">
          {visibleLocations.map((location, index) => {
            const [x, y] = markerCoordinates[location.id];
            return (
              <a href={`#${location.id}`} key={location.id}>
                <title>{location.displayName}</title>
                <circle
                  aria-hidden="true"
                  className="rd-map__hit-area"
                  cx={x}
                  cy={y}
                  fill="transparent"
                  pointerEvents="all"
                  r="27"
                />
                <circle
                  className={`rd-map__pulse rd-map__pulse--${location.brandId}`}
                  cx={x}
                  cy={y}
                  r="10"
                  style={{ "--marker-index": index }}
                />
                <circle
                  className={`rd-map__dot rd-map__dot--${location.brandId}`}
                  cx={x}
                  cy={y}
                  r="4.5"
                />
              </a>
            );
          })}
        </g>
      </svg>

      <figcaption className="rd-map__caption">
        {brands.map((brand) => (
          <span className={`rd-map__legend rd-map__legend--${brand.id}`} key={brand.id}>
            <i aria-hidden="true" />
            {brand.name}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
