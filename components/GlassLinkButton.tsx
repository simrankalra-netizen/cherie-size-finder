"use client";

// The liquid-glass button (components/ui/liquid-glass-button.tsx), used as a
// link. Its `asChild` option can't wrap a <Link> because the button renders
// several layers inside itself, so this wrapper navigates on click instead and
// warms the page up in advance so it opens instantly.

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { cn } from "@/lib/utils";

export default function GlassLinkButton({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(href);
  }, [router, href]);

  return (
    <LiquidButton
      type="button"
      size="xl"
      onClick={() => router.push(href)}
      aria-label={typeof children === "string" ? children : undefined}
      className={cn(
        // Without Tailwind's reset, buttons keep the browser's border and font.
        "border-0 [font-family:inherit] rounded-full",
        "text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--logo-cream)]",
        "focus-visible:ring-[var(--gold)]",
        className,
      )}
    >
      {children}
    </LiquidButton>
  );
}
