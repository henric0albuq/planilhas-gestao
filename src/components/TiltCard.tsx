import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { gsap } from "../lib/gsap";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
};

export default function TiltCard({ children, className = "", interactive = true }: TiltCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);
  const quickX = useRef<((value: number) => void) | null>(null);
  const quickY = useRef<((value: number) => void) | null>(null);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!interactive || event.pointerType !== "mouse" || !cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    if (!quickX.current || !quickY.current) {
      quickX.current = gsap.quickTo(cardRef.current, "rotationX", {
        duration: 0.35,
        ease: "power2.out",
      });
      quickY.current = gsap.quickTo(cardRef.current, "rotationY", {
        duration: 0.35,
        ease: "power2.out",
      });
    }
    quickX.current((0.5 - y) * 12);
    quickY.current((x - 0.5) * 12);
    if (glareRef.current) {
      glareRef.current.style.setProperty("--pointer-x", `${x * 100}%`);
      glareRef.current.style.setProperty("--pointer-y", `${y * 100}%`);
      glareRef.current.style.opacity = "1";
    }
  };

  const reset = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.65)",
      });
    }
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  return (
    <article
      ref={cardRef}
      className={`tilt-card ${className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ "--card-perspective": "1000px" } as CSSProperties}
    >
      <span className="card-glare" ref={glareRef} aria-hidden="true" />
      {children}
    </article>
  );
}
