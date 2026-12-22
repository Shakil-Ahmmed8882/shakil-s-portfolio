"use client";

import type { AnchorHTMLAttributes } from "react";
import { MAILTO_HREF, openEmailCompose } from "@/modules/shared/lib/email";

type TEmailLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel">;

/** mailto: link that opens Gmail compose in a new tab on desktop and the mail app on mobile. */
export const EmailLink = ({ onClick, children, ...rest }: TEmailLinkProps) => (
  <a
    {...rest}
    href={MAILTO_HREF}
    onClick={(event) => {
      onClick?.(event);
      openEmailCompose(event);
    }}
  >
    {children}
  </a>
);
