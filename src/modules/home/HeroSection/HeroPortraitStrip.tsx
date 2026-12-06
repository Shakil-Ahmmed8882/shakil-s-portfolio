import Image from "next/image";

const portraits = [
  { id: "outdoors", label: "Portrait outdoors", crop: "-116px -1px" },
  { id: "studio", label: "Portrait in a jacket", crop: "-90px -155px" },
  { id: "monochrome", label: "Black and white portrait", src: "/me/me.png" },
] as const;

export const HeroPortraitStrip = () => (
  <div className="hero-portraits" aria-label="Portraits of Shakil Ahmmed">
    <div className="hero-portraits-heading">
      <span className="hero-portraits-rule" />
      <span>Behind the work</span>
      <span className="hero-portraits-count">01 / 03</span>
    </div>
    <div className="hero-portraits-viewport">
      <div className="hero-portraits-track">
        {portraits.map((portrait, index) => (
          <div className="hero-portrait-frame" key={portrait.id}>
            <div className="hero-portrait-image" role="img" aria-label={portrait.label}>
              {"src" in portrait ? (
                <Image src={portrait.src} alt="" fill sizes="(max-width: 640px) 38vw, 180px" className="object-cover" />
              ) : (
                <div
                  className="hero-portrait-crop"
                  style={{ backgroundPosition: portrait.crop }}
                />
              )}
              <span className="hero-portrait-sheen" />
            </div>
            <span className="hero-portrait-index">0{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
