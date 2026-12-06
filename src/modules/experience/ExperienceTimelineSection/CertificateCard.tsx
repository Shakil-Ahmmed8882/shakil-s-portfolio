"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { TCertificate } from "../data/experiences";
import { CertificateModal } from "./CertificateModal";

type Props = { certificate: TCertificate; index: number };
export const CertificateCard = ({ certificate }: Props) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}
        className="group glass-card flex w-full items-start gap-4 rounded-xl p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-primary/25 bg-background/60">
          <Image src={certificate.logo} alt="" fill sizes="44px" className="object-contain p-1" />
        </span>
        <span className="min-w-0 flex-1"><span className="flex items-start justify-between gap-2"><strong className="text-sm leading-tight">{certificate.title}</strong><ArrowUpRight size={14} className="shrink-0 text-muted-foreground" /></span><span className="mt-1 block text-xs text-muted-foreground">{certificate.issuer} · {certificate.year}</span><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{certificate.detail}</span></span>
      </button>
      {open && <CertificateModal certificate={certificate} onClose={() => setOpen(false)} />}
    </>
  );
};
