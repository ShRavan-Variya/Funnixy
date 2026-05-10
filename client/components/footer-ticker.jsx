"use client";

export function FooterTicker({ items }) {
  const repeatedItems = [items, items, items, items];

  return (
    <div className="ticker-viewport overflow-hidden bg-[var(--ticker-background)] py-3 text-[var(--ticker-foreground)]">
      <div className="ticker-track ticker-track--marquee flex">
        {repeatedItems.map((group, groupIndex) => (
          <div
            key={groupIndex}
            className="flex shrink-0 pr-35 md:pr-60 lg:pr-100"
          >
            {group.map((item, index) => (
              <div key={`${item}-${groupIndex}-${index}`} className="ticker-item">
                {index === 0 && <span className="ticker-separator">✷</span>}
                <span>{item}</span>
                <span className="ticker-separator">✷</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
