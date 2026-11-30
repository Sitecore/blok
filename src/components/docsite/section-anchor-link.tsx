"use client";

import { mdiLinkVariant } from "@mdi/js";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icon } from "@/components/ui/icon";

interface SectionAnchorLinkProps {
  id: string;
  title: string;
}

export function SectionAnchorLink({ id, title }: SectionAnchorLinkProps) {
  const pathname = usePathname();

  if (
    !pathname?.startsWith("/bloks/") &&
    !pathname?.startsWith("/primitives/")
  ) {
    return null;
  }

  return (
    <Link
      href={`#${id}`}
      aria-label={`Link to ${title}`}
      title={`Link to ${title}`}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground opacity-0 transition-colors hover:bg-neutral-bg hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      <Icon path={mdiLinkVariant} size="sm" aria-hidden="true" />
    </Link>
  );
}
