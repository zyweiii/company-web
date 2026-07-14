import { useMemo, useState } from "react";
import { ArrowIcon } from "./Icons";

const supportedFilters = ["all", "youzi-pasta", "zhimayouzi"];

function LocationRow({ content, location, newWindowLabel, sizing = false }) {
  const phoneHref = `tel:${location.phone.replace(/[^0-9+]/g, "")}`;
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;
  const externalLabel = newWindowLabel ? `，${newWindowLabel}` : "";

  return (
    <li>
      <div className="location-list__heading">
        <span>{location.city}</span>
        <h3>{location.name}</h3>
      </div>
      <address>
        <span>{location.address}</span>
        {sizing ? <a>{location.phone}</a> : <a href={phoneHref}>{location.phone}</a>}
        <span className="location-list__hours">{location.hours}</span>
      </address>
      {sizing ? (
        <span className="icon-link">
          <ArrowIcon />
        </span>
      ) : (
        <a
          aria-label={`${content.mapLinkLabel}：${location.name}${externalLabel}`}
          className="icon-link"
          href={mapHref}
          rel="noreferrer"
          target="_blank"
        >
          <ArrowIcon />
        </a>
      )}
    </li>
  );
}

export function StableLocationDirectory({ content, locations, newWindowLabel }) {
  const [filter, setFilter] = useState("all");
  const filters = useMemo(() => {
    const filterByValue = new Map(content.filters.map((item) => [item.value, item]));
    return supportedFilters.map((value) => filterByValue.get(value)).filter(Boolean);
  }, [content.filters]);
  const visibleLocations = useMemo(
    () => (filter === "all" ? locations : locations.filter((location) => location.brandId === filter)),
    [filter, locations],
  );

  return (
    <div className="stable-location-directory">
      <div aria-label={content.filterLabel} className="location-filters" role="group">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item.value}
            className={filter === item.value ? "is-active" : ""}
            key={item.value}
            onClick={() => setFilter(item.value)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {content.resultsLabel.replace("{count}", visibleLocations.length)}
      </p>

      <div className="stable-location-directory__stage" style={{ position: "relative" }}>
        <ul
          aria-hidden="true"
          className="location-list stable-location-directory__sizer"
          style={{ pointerEvents: "none", userSelect: "none", visibility: "hidden" }}
        >
          {locations.map((location) => (
            <LocationRow
              content={content}
              key={`sizer-${location.brandId}-${location.name}`}
              location={location}
              newWindowLabel={newWindowLabel}
              sizing
            />
          ))}
        </ul>

        <ul
          className="location-list stable-location-directory__visible"
          data-location-filter={filter}
          key={filter}
          style={{ inset: 0, position: "absolute", width: "100%" }}
        >
          {visibleLocations.map((location) => (
            <LocationRow
              content={content}
              key={`${location.brandId}-${location.name}`}
              location={location}
              newWindowLabel={newWindowLabel}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
