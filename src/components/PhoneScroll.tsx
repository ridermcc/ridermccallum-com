/**
 * A phone frame with a scrollable screen. `src` is a full-page screenshot
 * taken at phone width (390 CSS px); the reader scrolls it inside the frame,
 * like the real page. Styles are inline so the frame looks the same in the
 * post and in the editor preview.
 *
 * `alt` describes the page and, like <Figure>, renders as a caption.
 */
const SCREEN_W = 280;
const SCREEN_H = Math.round((SCREEN_W * 844) / 390);
const BEZEL = 12;

export function PhoneScroll({
  src,
  alt,
  hideCaption = false,
  statusColor = "#0fa1b7",
}: {
  src: string;
  alt?: string;
  hideCaption?: boolean;
  statusColor?: string;
}) {
  return (
    <figure>
      <div
        style={{
          margin: "0 auto",
          width: SCREEN_W + BEZEL * 2,
          maxWidth: "100%",
          padding: BEZEL,
          borderRadius: 52,
          background: "#1b1b1f",
          boxShadow:
            "inset 0 0 0 2px #3a3a40, 0 28px 56px rgba(30,20,10,.22), 0 4px 12px rgba(30,20,10,.12)",
        }}
      >
        <div
          style={{
            position: "relative",
            height: SCREEN_H,
            borderRadius: 40,
            overflow: "hidden",
            background: statusColor,
          }}
        >
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: "0 0 auto 0",
              height: 40,
              zIndex: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "4px 26px 0 34px",
              background: statusColor,
              color: "#fff",
              font: "600 13px/1 -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            <span>9:41</span>
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: 9,
                width: 90,
                height: 26,
                marginLeft: -45,
                borderRadius: 14,
                background: "#000",
              }}
            />
            <svg width="40" height="11" viewBox="0 0 40 11">
              <rect x="0" y="7" width="2.6" height="4" rx="1" fill="#fff" />
              <rect x="4" y="5" width="2.6" height="6" rx="1" fill="#fff" />
              <rect x="8" y="2.5" width="2.6" height="8.5" rx="1" fill="#fff" />
              <rect x="12" y="0" width="2.6" height="11" rx="1" fill="#fff" />
              <rect x="19.5" y=".5" width="17" height="10" rx="3" fill="none" stroke="#fff" opacity=".5" />
              <rect x="21" y="2" width="14" height="7" rx="1.6" fill="#fff" />
            </svg>
          </div>
          <div
            tabIndex={0}
            role="region"
            aria-label={alt ? `${alt} (scrollable)` : "Scrollable page"}
            style={{
              position: "absolute",
              inset: "40px 0 0 0",
              overflowY: "auto",
              overscrollBehavior: "contain",
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt ?? ""} loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
          </div>
        </div>
      </div>
      {alt && !hideCaption ? <figcaption>{alt}</figcaption> : null}
    </figure>
  );
}
