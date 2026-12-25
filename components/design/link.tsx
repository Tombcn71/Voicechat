"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

const locales = ["nl", "en"];

export function useLang() {
  const first = usePathname().split("/")[1] ?? "nl";
  return locales.includes(first) ? first : "nl";
}

type Props = Omit<ComponentProps<typeof NextLink>, "href"> & {
  to: string;
  hash?: string;
  search?: Record<string, string | number | boolean | undefined>;
};

/** Same API as the design's router Link, mapped onto Next.js routes under /{lang}. */
export function Link({ to, hash, search, ...rest }: Props) {
  const lang = useLang();
  const query = search
    ? "?" +
      new URLSearchParams(
        Object.entries(search)
          .filter(([, v]) => v !== undefined)
          .map(([k, v]) => [k, String(v)]),
      ).toString()
    : "";
  const path = to === "/" ? `/${lang}` : `/${lang}${to}`;
  return <NextLink href={`${path}${query}${hash ? `#${hash}` : ""}`} {...rest} />;
}
