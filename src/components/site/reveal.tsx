"use client";

import { ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "span";
};

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const { ref, isVisible } = useReveal();

  const Tag = as as keyof JSX.IntrinsicElements;

  return (
    <Tag
      // @ts-expect-error - ref typing across intrinsic elements
      ref={ref}
      className={cn("reveal", isVisible && "is-visible", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
