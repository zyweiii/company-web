import { useMemo, useState } from "react";
import { ArrowIcon } from "./Icons";
import { TaiwanLocationMap } from "./TaiwanLocationMap";

export function LocationsSection({ content, locations, media, newWindowLabel }) {
  const [filter, setFilter] = useState("all");
  const visibleLocations = useMemo(
    () => (filter === "all" ? locations : locations.filter((location) => location.brandId === filter)),
    [filter, locations],
  );

  return (
    <section className="locations-section" id="locations">
      <div className="locations-section__visual">
        <div>
          <span aria-hidden="true" className="section-index">04</span>
          <h2>{content.title}</h2>
          <p>{content.intro}</p>
        </div>
        <TaiwanLocationMap labels={content.mapLabels} />
        <img alt={content.kitchenImageAlt} loading="lazy" src={media.kitchen} />
      </div>

      <div className="locations-section__directory">
        <div aria-label={content.filterLabel} className="location-filters" role="group">
          {content.filters.map((item) => (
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

        <p aria-live="polite" className="sr-only">
          {content.resultsLabel.replace("{count}", visibleLocations.length)}
        </p>

        <ul className="location-list">
          {visibleLocations.map((location) => (
            <li key={`${location.brandId}-${location.name}`}>
              <div className="location-list__heading">
                <span>{location.city}</span>
                <h3>{location.name}</h3>
              </div>
              <address>
                <span>{location.address}</span>
                <a href={`tel:${location.phone.replace(/[^0-9+]/g, "")}`}>{location.phone}</a>
              </address>
              <a
                aria-label={`${content.mapLinkLabel}：${location.name}`}
                className="icon-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`}
                rel="noreferrer"
                target="_blank"
              >
                <span className="sr-only">{newWindowLabel}</span>
                <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
