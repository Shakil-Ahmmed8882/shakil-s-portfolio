import { skills } from "@/modules/skill/data/skills";

const aliases: Record<string, string> = {
  "Tailwind CSS": "Tailwind CSS",
  Stripe: "Stripe & Webhooks",
  Webhooks: "Stripe & Webhooks",
  BullMQ: "BullMQ",
  "JWT & OAuth": "JWT & OAuth",
};

// Logos used in projects but not listed in the skills section.
const extraIcons: Record<string, string> = {
  NestJS: "/skill-icons/nestjs.svg",
  OpenRouter: "/skill-icons/openrouter.svg",
};

const glyphPaths: Record<string, string> = {
  OAuth: '<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3M16 7l3 3M14 9l2 2"/>',
  NextAuth: '<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3M16 7l3 3M14 9l2 2"/>',
  "AES-256-GCM": '<rect x="4" y="10.5" width="16" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 15v2"/>',
  "bKash sandbox": '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 15h1.5"/>',
  IndexedDB: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  Cloudinary: '<path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9.5a4.2 4.2 0 0 1 0 8.5z"/>',
};
const fallbackGlyph = '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>';

export const TechIcon = ({ name, size = 20 }: { name: string; size?: number }) => {
  const lookup = aliases[name] ?? name;
  const skill = skills.find((item) => item.name.toLowerCase() === lookup.toLowerCase() && (item.darkIcon ?? item.icon));

  const iconSrc = skill?.darkIcon ?? skill?.icon ?? extraIcons[name];

  if (iconSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={iconSrc} alt="" aria-hidden="true" width={size} height={size} className="flex-none object-contain" style={{ width: size, height: size }} />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="grid flex-none place-items-center rounded-[6px] bg-[rgba(23,201,240,0.12)] text-[hsl(var(--accent-primary))]"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 24 24"
        width={size * 0.7}
        height={size * 0.7}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        dangerouslySetInnerHTML={{ __html: glyphPaths[name] ?? fallbackGlyph }}
      />
    </span>
  );
};
