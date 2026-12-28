"use client";

import { useEffect, useMemo, useState } from "react";
import { formatSqft, sellingHomes, type HomeStatus, type SellingHome } from "@/data/homes";
import { Lightbox } from "@/components/Lightbox";

const filters: Array<"All" | HomeStatus> = ["All", "Active", "Coming Soon", "Under Contract"];

type HomeMediaView = "photos" | "video";

function inquire(propertyId: string) {
  window.dispatchEvent(new CustomEvent("vla-inquire", { detail: propertyId }));
  document.getElementById("interest")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function HomeMediaTabs({
  view,
  onChange,
  label,
}: {
  view: HomeMediaView;
  onChange: (view: HomeMediaView) => void;
  label: string;
}) {
  return (
    <div className="sheet-tabs home-media-tabs" role="tablist" aria-label={label}>
      {(
        [
          ["photos", "Photos Gallery"],
          ["video", "Before & After Video"],
        ] as const
      ).map(([id, tabLabel]) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={view === id}
          className={(view === id ? "filter active" : "filter") + (id === "video" ? " video-tab" : "")}
          onClick={() => onChange(id)}
        >
          {id === "video" ? "▶ " : ""}{tabLabel}
        </button>
      ))}
    </div>
  );
}

function HomeVideo({ home }: { home: SellingHome }) {
  if (!home.video) return null;
  return (
    <div className="video-frame home-video">
      <video controls playsInline poster={home.video.poster} preload="metadata">
        <source src={home.video.src} type="video/mp4" />
      </video>
      <p className="photo-caption">{home.video.caption}</p>
    </div>
  );
}

export function HomesShowcase() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<SellingHome | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [cardViews, setCardViews] = useState<Record<string, HomeMediaView>>({});
  const [modalView, setModalView] = useState<HomeMediaView>("photos");

  const homes = useMemo(
    () => (filter === "All" ? sellingHomes : sellingHomes.filter((home) => home.status === filter)),
    [filter],
  );

  const photo = active?.photos[photoIndex];

  function openHome(home: SellingHome, view: HomeMediaView = "photos") {
    setActive(home);
    setPhotoIndex(0);
    setLightbox(false);
    setModalView(home.video ? view : "photos");
  }

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !lightbox) setActive(null);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active, lightbox]);

  return (
    <section className="section" id="homes" aria-labelledby="homes-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Currently selling</p>
            <h2 id="homes-heading">
              Real homes,
              <em> ready to tour.</em>
            </h2>
          </div>
          <p className="section-copy">
            Every photograph here is from the finished VLA Homes inventory. Open a home for the full
            gallery, specs, and a direct inquiry.
          </p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter homes by status">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={filter === item ? "filter active" : "filter"}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {homes.length === 0 ? (
          <p className="empty-state">No homes match this status right now.</p>
        ) : (
          <div className="home-grid">
            {homes.map((home) => {
              const cardView = home.video ? (cardViews[home.id] ?? "photos") : "photos";
              return (
                <article key={home.id} className="home-card">
                  {cardView === "video" && home.video ? (
                    <div className="home-card-video">
                      <HomeVideo home={home} />
                    </div>
                  ) : (
                    <button
                      className="home-card-media"
                      type="button"
                      onClick={() => openHome(home, "photos")}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={home.cover} alt={`${home.address} exterior`} />
                      <span className={`status status-${home.status.replaceAll(" ", "-").toLowerCase()}`}>
                        {home.status}
                      </span>
                    </button>
                  )}
                  {home.video ? (
                    <HomeMediaTabs
                      view={cardView}
                      label={`${home.address} media`}
                      onChange={(view) => setCardViews((current) => ({ ...current, [home.id]: view }))}
                    />
                  ) : null}
                  <div className="home-card-body">
                    <p className="home-kicker">
                      {home.kind} · {home.style}
                    </p>
                    <h3>{home.address}</h3>
                    <p className="home-city">{home.cityLine}</p>
                    <p className="home-price">{home.priceLabel}</p>
                    <p className="home-specs">
                      {home.beds} Bed · {home.baths} Bath · {formatSqft(home.sqft)}
                    </p>
                    <button className="text-link" type="button" onClick={() => openHome(home, cardView)}>
                      View this home
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {active ? (
        <div
          className="modal-backdrop"
          onClick={() => {
            setActive(null);
            setLightbox(false);
          }}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="home-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={() => setActive(null)}>
              Close
            </button>
            <div className="modal-gallery">
              {active.video ? (
                <HomeMediaTabs
                  view={modalView}
                  label={`${active.address} media`}
                  onChange={setModalView}
                />
              ) : null}
              {modalView === "video" && active.video ? (
                <HomeVideo home={active} />
              ) : (
                <>
                  <button
                    className="modal-hero"
                    type="button"
                    onClick={() => setLightbox(true)}
                    aria-label="Open photo lightbox"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo?.src} alt={photo?.alt ?? active.address} />
                  </button>
                  <div className="thumb-row">
                    {active.photos.map((item, index) => (
                      <button
                        key={item.src}
                        type="button"
                        className={index === photoIndex ? "thumb active" : "thumb"}
                        onClick={() => setPhotoIndex(index)}
                        aria-label={item.caption}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.src} alt="" />
                      </button>
                    ))}
                  </div>
                  <p className="photo-caption">{photo?.caption}</p>
                </>
              )}
            </div>
            <div className="modal-copy">
              <p className="eyebrow">
                {active.status}
                {active.statusNote ? ` · ${active.statusNote}` : ""}
              </p>
              <h3 id="home-modal-title">{active.address}</h3>
              <p className="home-city">{active.cityLine}</p>
              <p className="home-price">{active.priceLabel}</p>
              <dl className="spec-list">
                <div>
                  <dt>Type</dt>
                  <dd>
                    {active.kind} · {active.style}
                  </dd>
                </div>
                <div>
                  <dt>Beds / baths</dt>
                  <dd>
                    {active.beds} Bed / {active.baths} Bath
                  </dd>
                </div>
                <div>
                  <dt>Living area</dt>
                  <dd>{formatSqft(active.sqft)}</dd>
                </div>
                {active.lot ? (
                  <div>
                    <dt>Lot</dt>
                    <dd>{active.lot}</dd>
                  </div>
                ) : null}
                {active.year ? (
                  <div>
                    <dt>Year</dt>
                    <dd>{active.year}</dd>
                  </div>
                ) : null}
                {active.mls ? (
                  <div>
                    <dt>MLS</dt>
                    <dd>{active.mls}</dd>
                  </div>
                ) : null}
              </dl>
              <p>{active.summary}</p>
              <h4>Neighborhood</h4>
              <p>{active.neighborhoodCopy}</p>
              <h4>Highlights</h4>
              <ul>
                {active.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button
                className="button"
                type="button"
                onClick={() => {
                  inquire(active.id);
                  setActive(null);
                  setLightbox(false);
                }}
              >
                Inquire About This Home
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {lightbox && photo ? (
        <Lightbox
          src={photo.src}
          alt={photo.alt}
          caption={photo.caption}
          onClose={() => setLightbox(false)}
          onPrev={() =>
            setPhotoIndex((index) => (active ? (index + active.photos.length - 1) % active.photos.length : 0))
          }
          onNext={() => setPhotoIndex((index) => (active ? (index + 1) % active.photos.length : 0))}
        />
      ) : null}
    </section>
  );
}
