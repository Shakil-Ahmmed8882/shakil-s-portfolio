import Image from "next/image";
import { content } from "@/config/content";
import { CONTACT_EMAIL, socialLinks, type TSocial } from "@/modules/shared/data/socials";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { ContactForm } from "../../ContactSection/ContactForm";

const socialIconSources: Partial<Record<TSocial["id"], string>> = {
  whatsapp: "/social-icons/whatsapp.svg",
  linkedin: "/social-icons/linkedIn.png",
  facebook: "/social-icons/facebook.svg",
  github: "/social-icons/github.svg",
};

const contactSocials = socialLinks.filter(
  (item) => item.id !== "email" && item.href,
);

const ContactSocialRow = ({ item }: { item: TSocial }) => {
  const iconSrc = socialIconSources[item.id];
  if (!iconSrc) return null;

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className="flex min-h-[66px] items-center gap-[14px] rounded-[14px] border border-white/[.06] bg-white/[.04] px-[14px] py-[11px] transition-colors hover:border-[hsl(var(--accent-primary)/.35)]"
    >
      <span
        className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-[12px] border"
        style={{
          backgroundColor: "hsl(var(--accent-primary) / .08)",
          borderColor: "hsl(var(--accent-primary) / .22)",
        }}
      >
        <Image
          src={iconSrc}
          alt=""
          width={20}
          height={20}
          unoptimized={iconSrc.endsWith(".svg")}
        />
      </span>
      <span className="flex-1 text-[14px] font-semibold">{item.label}</span>
      <span className="text-[12px] text-foreground/50" aria-hidden="true">
        ↗
      </span>
    </a>
  );
};

export const ContactV4 = () => {
  const titleParts = content.contact.title.split(" ");

  return (
    <ParallaxSection
      id="contact"
      ghostTitle={content.ghost.contact}
      className="!pt-[40px] !pb-[34px]"
    >
      <div className="w-full">
        <header>
          <div className="foam-eyebrow">{content.contact.eyebrow.replace(/^05/, "06")}</div>
          <h2 className="mt-[16px] font-display text-[54px] font-semibold leading-none tracking-[-.035em]">
            {titleParts[0]}{" "}
            <span className="text-primary">{titleParts.slice(1).join(" ")}</span>
          </h2>
          <p className="mt-[12px] max-w-[560px] text-[17px] leading-[1.6] text-foreground/70">
            {content.contact.subtitle}
          </p>
        </header>

        <div className="foam-card relative mt-[34px] flex min-h-[122px] flex-col items-start justify-between gap-5 overflow-hidden px-[30px] py-[28px] sm:flex-row sm:items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[60px] -top-[60px] h-[240px] w-[240px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, hsl(var(--accent-primary) / .16), transparent 70%)",
            }}
          />
          <div className="relative z-10 min-w-0">
            <div className="font-ui-mono text-[11px] uppercase tracking-[.14em] text-foreground/50">
              Email me
            </div>
            <div className="mt-2 break-all font-display text-[clamp(18px,2.2vw,32px)] font-semibold leading-tight tracking-[-.02em] sm:break-normal">
              {CONTACT_EMAIL}
            </div>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="relative z-10 inline-flex h-[44px] flex-none items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] text-[14px] font-semibold text-slate-950 shadow-[0_4px_20px_-4px_hsl(var(--accent-primary)/.45)] transition-[filter,transform] hover:brightness-110 active:scale-[.98]"
          >
            Write an email <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mt-[14px] grid grid-cols-1 items-start gap-[14px] xl:grid-cols-[1.4fr_1fr]">
          <div className="foam-card p-6 [&_form]:gap-[14px] [&_form>div:first-child]:gap-[14px] [&_form>div:first-child>div]:gap-[7px] [&_form>div:nth-child(2)]:gap-[7px] [&_form>button]:mt-[2px] [&_form>button]:h-[44px] [&_form>button]:gap-[8px] [&_form>button]:px-[24px] [&_form>button]:py-0 [&_form>button]:text-[14px] [&_form>button_svg]:hidden [&_form>button]:after:content-['↗'] [&_input]:h-[46px] [&_input]:border-white/10 [&_input]:bg-white/[.03] [&_input]:py-0 [&_label_svg]:hidden [&_label]:leading-[normal] [&_textarea]:h-[120px] [&_textarea]:min-h-[120px] [&_textarea]:resize-none"
          >
            <ContactForm />
          </div>

          <aside className="foam-card flex flex-col gap-[9px] p-[18px]">
            <div className="font-ui-mono m-[2px_0_4px] text-[11px] uppercase tracking-[.14em] text-foreground/55">
              Elsewhere
            </div>
            {contactSocials.map((item) => (
              <ContactSocialRow key={item.id} item={item} />
            ))}
          </aside>
        </div>
      </div>
    </ParallaxSection>
  );
};
