
"use client";

import Link from "next/link";
import { useRef } from "react";
import type { ReactNode, PointerEvent } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  href: string;
  className?: string;
}

export default function MagneticButton({
  children,
  href,
  className = "",
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef({ x: 0, y: 0 });

  const handleEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;

    const rect = e.currentTarget.getBoundingClientRect();

    centerRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  };

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const x = e.clientX - centerRef.current.x;
    const y = e.clientY - centerRef.current.y;

    wrapper.style.transform = `translate3d(${x * 0.3}px, ${y * 0.3}px, 0)`;
  };

  const handleLeave = () => {
    if (!wrapperRef.current) return;

    wrapperRef.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={wrapperRef}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="inline-flex w-fit transform-gpu will-change-transform transition-transform duration-200 ease-out"
    >
      <Link href={href} className={className}>
        {children}
      </Link>
    </div>
  );
}
