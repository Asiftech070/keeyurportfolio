
interface InfiniteMarqueeProps {
  items: string[];
  reverse?: boolean;
}

export default function InfiniteMarquee({
  items,
  reverse = false,
}: InfiniteMarqueeProps) {
  return (
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
      <div className="marquee-track">
        {[0, 1, 2, 3].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy > 0}>
            {items.map((item, index) => (
              <span className="marquee-item" key={`${copy}-${index}`}>
                {item}
                <span className="marquee-star">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
