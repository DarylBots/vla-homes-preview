"use client";

import { useEffect, useMemo, useState } from "react";
import { upcomingBuilds, type HomePhoto, type UpcomingBuild } from "@/data/homes";
import { Lightbox } from "@/components/Lightbox";

type AlmontView = "renders" | "video" | "plans";
type WomackView = "gallery" | "video";
type DetailId = "almont" | "womack";

function requestAccess(propertyId: string) {
  window.dispatchEvent(new CustomEvent("vla-inquire", { detail: propertyId }));
  document.getElementById("interest")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function AlmontMedia({
  build,
  compact = false,
}: {
  build: UpcomingBuild;
  compact?: boolean;
}) {
  const renders = build.renders ?? [];
  const plans = useMemo(
    () => [...(build.sitePlans ?? []), ...(build.drawings ?? [])],
    [build.drawings, build.sitePlans],
  );
  const [view, setView] = useState<AlmontView>("renders");
  const [renderIndex, setRenderIndex] = useState(0);
  const [planIndex, setPlanIndex] = useState(0);
  const [lightbox, setLightbox] = useState<"renders" | "plans" | null>(null);

  const currentRender = renders[renderIndex] ?? renders[0];
  const currentPlan = plans[planIndex] ?? plans[0];
  const lightboxItems: HomePhoto[] = lightbox === "plans" ? plans : renders;
  const lightboxIndex = lightbox === "plans" ? planIndex : renderIndex;
  const lightboxItem = lightboxItems[lightboxIndex];

  return (
    <div className={compact ? "almont-media compact" : "almont-media"}>
      <div className="sheet-tabs" role="tablist" aria-label="Almont media">
        {(
          [
            ["renders", "Renderings Gallery"],
            ["video", "Walkthrough Video"],
            ["plans", "Site Plans & Drawings"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            className={(view === id ? "filter active" : "filter") + (id === "video" ? " video-tab" : "")}
            onClick={() => setView(id)}
          >
            {id === "video" ? "▶ " : ""}{label}
          </button>
        ))}
      </div>

      {view === "renders" && currentRender ? (
        <>
          <button
            className="sheet-frame render-frame almont-lead"
            type="button"
            onClick={() => setLightbox("renders")}
            aria-label="Open renderings lightbox"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={currentRender.src} alt={currentRender.alt} />
            <span className="concept-tag">{build.conceptTag ?? "Pre-Construction Concept"}</span>
          </button>
          <div className="thumb-row">
            {renders.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className={index === renderIndex ? "thumb active" : "thumb"}
                onClick={() => setRenderIndex(index)}
                aria-label={item.caption}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt="" />
              </button>
            ))}
          </div>
          <p className="photo-caption">{currentRender.caption}</p>
        </>
      ) : null}

      {view === "video" && build.video ? (
        <div className="video-frame">
          <video controls playsInline poster={build.video.poster} preload="metadata">
            <source src={build.video.src} type="video/mp4" />
          </video>
          <p className="photo-caption">{build.video.caption}</p>
        </div>
      ) : null}

      {view === "plans" && currentPlan ? (
        <>
          <div className="sheet-tabs plan-tabs" role="tablist" aria-label="Almont site plans and drawings">
            {plans.map((plan, index) => (
              <button
                key={plan.src}
                type="button"
                role="tab"
                aria-selected={planIndex === index}
                className={planIndex === index ? "filter active" : "filter"}
                onClick={() => setPlanIndex(index)}
              >
                {plan.shortLabel ?? plan.caption}
              </button>
            ))}
          </div>
          <button
            className="sheet-frame plan-frame"
            type="button"
            onClick={() => setLightbox("plans")}
            aria-label={`Open ${currentPlan.caption}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={currentPlan.preview ?? currentPlan.src} alt={currentPlan.alt} />
          </button>
          <p className="photo-caption">
            {currentPlan.caption}. Site plans are locked to the June 22, 2026 stamped survey: 65&apos; ×
            136&apos; = 8,840 SF, R-4 zoning. Click a sheet to zoom.
          </p>
        </>
      ) : null}

      {lightbox && lightboxItem ? (
        <Lightbox
          src={lightboxItem.src}
          alt={lightboxItem.alt}
          caption={lightboxItem.caption}
          onClose={() => setLightbox(null)}
          onPrev={() => {
            if (lightbox === "plans") {
              setPlanIndex((index) => (index + plans.length - 1) % plans.length);
            } else {
              setRenderIndex((index) => (index + renders.length - 1) % renders.length);
            }
          }}
          onNext={() => {
            if (lightbox === "plans") {
              setPlanIndex((index) => (index + 1) % plans.length);
            } else {
              setRenderIndex((index) => (index + 1) % renders.length);
            }
          }}
        />
      ) : null}
    </div>
  );
}

function WomackMedia({
  build,
  compact = false,
}: {
  build: UpcomingBuild;
  compact?: boolean;
}) {
  const photos = build.renders ?? [];
  const [view, setView] = useState<WomackView>("gallery");
  const [photoIndex, setPhotoIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const current = photos[photoIndex] ?? photos[0];

  return (
    <div className={compact ? "womack-media compact" : "womack-media"}>
      <div className="sheet-tabs" role="tablist" aria-label="Womack media">
        {(
          [
            ["gallery", "Staged Gallery"],
            ["video", "Beginning-to-End Video"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            className={(view === id ? "filter active" : "filter") + (id === "video" ? " video-tab" : "")}
            onClick={() => setView(id)}
          >
            {id === "video" ? "▶ " : ""}{label}
          </button>
        ))}
      </div>

      {view === "gallery" && current ? (
        <>
          <button
            className="sheet-frame render-frame womack-lead"
            type="button"
            onClick={() => setLightbox(true)}
            aria-label="Open staged gallery lightbox"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt} />
            <span className="status status-coming-soon">{build.status}</span>
            <span className="concept-tag">{current.tag ?? build.conceptTag ?? "Staged Concept · Coming Soon"}</span>
          </button>
          <div className="thumb-row">
            {photos.map((item, index) => (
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
          <p className="photo-caption">{current.caption}</p>
        </>
      ) : null}

      {view === "video" && build.video ? (
        <div className="video-frame">
          <video controls playsInline poster={build.video.poster} preload="metadata">
            <source src={build.video.src} type="video/mp4" />
          </video>
          <p className="photo-caption">{build.video.caption}</p>
        </div>
      ) : null}

      {lightbox && current ? (
        <Lightbox
          src={current.src}
          alt={current.alt}
          caption={current.caption}
          onClose={() => setLightbox(false)}
          onPrev={() => setPhotoIndex((index) => (index + photos.length - 1) % photos.length)}
          onNext={() => setPhotoIndex((index) => (index + 1) % photos.length)}
        />
      ) : null}
    </div>
  );
}

function AlmontSpecs({ build }: { build: UpcomingBuild }) {
  return (
    <>
      <p>{build.summary}</p>
      <dl className="spec-list">
        {build.specs.map((spec) => (
          <div key={spec.label}>
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>
      <ul>
        {build.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="note">
        Concept renders and the walkthrough illustrate the updated design. Final finishes and the
        garage configuration are confirmed with Architecture &amp; Permits.
      </p>
    </>
  );
}

function WomackSpecs({ build }: { build: UpcomingBuild }) {
  return (
    <>
      {build.anticipatedPrice ? <p className="home-price">Planned {build.anticipatedPrice}</p> : null}
      <p>{build.summary}</p>
      <dl className="spec-list">
        {build.specs.map((spec) => (
          <div key={spec.label}>
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>
      <ul>
        {build.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="note">
        Staged concept images show the planned renovation and addition. The original exterior photo
        is the house before work began. Final finishes are confirmed as construction is completed.
      </p>
    </>
  );
}

export function Development() {
  const almont = upcomingBuilds[0];
  const womack = upcomingBuilds[1];
  const [detail, setDetail] = useState<DetailId | null>(null);

  useEffect(() => {
    if (!detail) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector(".lightbox")) setDetail(null);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [detail]);

  return (
    <section className="section section-alt" id="development" aria-labelledby="development-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">In development</p>
            <h2 id="development-heading">
              Upcoming builds
              <em> and concepts.</em>
            </h2>
          </div>
          <p className="section-copy">
            Almont is shown with the updated pre-construction renders, walkthrough, and site plans.
            Womack is Coming Soon, with a staged concept gallery and a beginning-to-end renovation
            video.
          </p>
        </div>

        <article className="development-card almont-card">
          <div className="blueprint-stage">
            <AlmontMedia build={almont} compact />
          </div>

          <div className="development-copy">
            <p className="eyebrow">{almont.status}</p>
            <h3>{almont.address}</h3>
            <p className="home-city">{almont.cityLine}</p>
            <AlmontSpecs build={almont} />
            <div className="development-actions">
              <button className="button" type="button" onClick={() => setDetail("almont")}>
                View Almont details
              </button>
              <button className="button button-outline" type="button" onClick={() => requestAccess(almont.id)}>
                Inquire About Almont
              </button>
            </div>
          </div>
        </article>

        <article className="development-card womack-card">
          <div className="blueprint-stage">
            <WomackMedia build={womack} compact />
          </div>
          <div className="development-copy">
            <p className="eyebrow">{womack.status}</p>
            <h3>{womack.address}</h3>
            <p className="home-city">{womack.cityLine}</p>
            <WomackSpecs build={womack} />
            <div className="development-actions">
              <button className="button" type="button" onClick={() => setDetail("womack")}>
                View Womack details
              </button>
              <button className="button button-outline" type="button" onClick={() => requestAccess(womack.id)}>
                Request Early Access
              </button>
            </div>
          </div>
        </article>
      </div>

      {detail === "almont" ? (
        <div className="modal-backdrop" onClick={() => setDetail(null)}>
          <div
            className="modal almont-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="almont-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="almont-modal-bar">
              <button className="modal-close" type="button" onClick={() => setDetail(null)}>
                Close
              </button>
            </div>
            <div className="modal-gallery">
              <AlmontMedia build={almont} />
            </div>
            <div className="modal-copy">
              <p className="eyebrow">{almont.status}</p>
              <h3 id="almont-modal-title">{almont.address}</h3>
              <p className="home-city">{almont.cityLine}</p>
              <AlmontSpecs build={almont} />
              <button
                className="button"
                type="button"
                onClick={() => {
                  requestAccess(almont.id);
                  setDetail(null);
                }}
              >
                Inquire About Almont
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {detail === "womack" ? (
        <div className="modal-backdrop" onClick={() => setDetail(null)}>
          <div
            className="modal almont-modal womack-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="womack-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="almont-modal-bar">
              <button className="modal-close" type="button" onClick={() => setDetail(null)}>
                Close
              </button>
            </div>
            <div className="modal-gallery">
              <WomackMedia build={womack} />
            </div>
            <div className="modal-copy">
              <p className="eyebrow">{womack.status}</p>
              <h3 id="womack-modal-title">{womack.address}</h3>
              <p className="home-city">{womack.cityLine}</p>
              <WomackSpecs build={womack} />
              <button
                className="button"
                type="button"
                onClick={() => {
                  requestAccess(womack.id);
                  setDetail(null);
                }}
              >
                Request Early Access
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
