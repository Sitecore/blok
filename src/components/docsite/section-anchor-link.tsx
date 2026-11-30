"use client";

import { mdiCheck, mdiLinkVariant } from "@mdi/js";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useState } from "react";

import { Icon } from "@/components/ui/icon";
import { TELEMETRY_EVENTS, track } from "@/lib/telemetry";

interface SectionAnchorLinkProps {
  id: string;
  title: string;
}

export function SectionAnchorLink({ id, title }: SectionAnchorLinkProps) {
  const pathname = usePathname();
  const [hasCopied, setHasCopied] = useState(false);

  useEffect(() => {
    if (!hasCopied) return;
    const timeout = setTimeout(() => setHasCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [hasCopied]);

  if (
    !pathname?.startsWith("/bloks/") &&
    !pathname?.startsWith("/primitives/")
  ) {
    return null;
  }

  const handleClick = async (event: MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks (new tab/window) behave like a normal link.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();

    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#${id}`;

    try {
      await navigator.clipboard.writeText(url);
      setHasCopied(true);
      const pageType = pathname.startsWith("/primitives/")
        ? "primitive"
        : "blok";
      const itemName = pathname.split("/")[2];
      track(TELEMETRY_EVENTS.copy_url, {
        page: pageType,
        path: pathname,
        href: url,
        section_id: id,
        section_title: title,
        ...(pageType === "primitive"
          ? { component_name: itemName }
          : { block_name: itemName }),
      });
    } catch {
      console.error("Failed to copy section link to clipboard");
    }
  };

  return (
    <a
      href={`#${id}`}
      onClick={handleClick}
      aria-label={
        hasCopied ? `Link to ${title} copied` : `Copy link to ${title}`
      }
      title={hasCopied ? "Link copied" : `Copy link to ${title}`}
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-bg text-primary transition-[opacity,background-color] hover:bg-neutral-bg-active group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${hasCopied ? "opacity-100" : "opacity-0"}`}
    >
      <Icon
        path={hasCopied ? mdiCheck : mdiLinkVariant}
        size="sm"
        aria-hidden="true"
      />
    </a>
  );
}
