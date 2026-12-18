import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function SectionHead({
  index,
  label,
  title,
  accent,
  dark = false,
}: {
  index: string;
  label: string;
  title: ReactNode;
  accent?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <div className="flex items-center gap-4 mb-6">
          <span
            className={`font-display text-[13px] font-600 tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border ${
              dark
                ? "border-white/15 text-white/70"
                : "border-ink/15 text-ink/70"
            } font-semibold`}
          >
            <span className={`${dark ? "text-accent-bright" : "text-accent"} mr-2`}>{index}</span> {label}
          </span>
          <span className={`h-px flex-1 ${dark ? "bg-white/10" : "bg-ink/10"}`} />
          <span className={`font-display text-sm ${dark ? "text-white/30" : "text-ink/30"}`}>
            ({index})
          </span>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <h2
          className={`font-display font-bold tracking-[-0.03em] leading-[0.95] text-[clamp(2.4rem,6vw,4.8rem)] ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}{" "}
          {accent && (
            <span className={`font-serif italic font-normal ${dark ? "text-accent-bright" : "text-accent"}`}>{accent}</span>
          )}
        </h2>
      </Reveal>
    </div>
  );
}

export function Counter({ to, suffix = "", duration = 1600 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            setVal(Math.round(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}
