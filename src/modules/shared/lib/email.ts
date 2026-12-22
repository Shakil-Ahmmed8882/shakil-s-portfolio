import type { MouseEvent } from "react";
import { CONTACT_EMAIL } from "@/modules/shared/data/socials";

export const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`;
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`;

const isMobileDevice = () => {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(ua)) return true;
  // iPadOS reports a desktop user agent but is a touch-first device.
  return navigator.maxTouchPoints > 1 && window.matchMedia("(pointer: coarse)").matches;
};

/**
 * Click handler for any link whose href is `mailto:`.
 * Desktop: opens Gmail compose (recipient only) in a new tab. Mobile: lets the browser follow
 * the mailto: href so the device's mail app opens. If the popup is blocked, falls back to mailto.
 */
export const openEmailCompose = (event: MouseEvent<HTMLElement>) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (isMobileDevice()) return;

  event.preventDefault();
  const tab = window.open(GMAIL_COMPOSE_URL, "_blank");
  if (tab) {
    tab.opener = null;
    return;
  }
  window.location.href = MAILTO_HREF;
};
