import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/modules/shared/scroll/SmoothScrollProvider";
import { SocialBar } from "@/modules/shared/components/SocialBar";
import { ClickRipple } from "@/modules/shared/effects/ClickRipple";
import { Toaster } from "sonner";
import { content } from "@/config/content";

/* Fonts are self-hosted so every route renders the same fonts, online or offline. Do not change them. */
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: content.site.metaTitle,
  description: content.site.metaDescription,
};

type Props = { children: React.ReactNode };

export default function RootLayout(props: Props) {
  const { children } = props;
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} dark`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <SmoothScrollProvider>
          <SocialBar />
          <ClickRipple />
          <div className="relative z-10 overflow-x-clip">{children}</div>
          <Toaster position="bottom-right" theme="dark" />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
