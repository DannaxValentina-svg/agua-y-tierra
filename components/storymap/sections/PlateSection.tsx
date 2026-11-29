import Image from "next/image";
import type { PlateSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { PhotoPlaceholder } from "../PhotoPlaceholder";

/**
 * One full-width plate (lámina) and its caption, sized to fit a single
 * screen. Shows a placeholder until an image is set in the content.
 */
export function PlateSection({ content }: { content: PlateSectionContent }) {
  return (
    <Section center>
      <figure className="w-full max-w-[60rem]">
        {content.image ? (
          <Image
            src={content.image.src}
            alt={content.image.alt}
            width={content.image.width}
            height={content.image.height}
            sizes="(min-width: 1000px) 960px, 100vw"
            className="mx-auto block h-auto max-h-[calc(100svh-13rem)] w-auto max-w-full rounded-xl shadow-[0_18px_50px_-28px_rgba(20,20,20,0.5)]"
          />
        ) : (
          // Full width, unless the screen is too short for the 16:9 box plus
          // the caption: then it narrows so everything fits in one screen.
          <div className="mx-auto w-[min(100%,calc((100svh-13rem)*16/9))] [&>div]:mt-0">
            <PhotoPlaceholder label={content.placeholder} />
          </div>
        )}
        {content.caption && (
          <figcaption className="mx-auto mt-[1.2rem] w-fit max-w-[44rem] rounded-xl bg-panel px-5 py-3 backdrop-blur-[7px] text-balance font-display text-[clamp(1.1rem,2.4vw,1.4rem)] italic leading-[1.35] text-ink">
            {content.caption}
          </figcaption>
        )}
      </figure>
    </Section>
  );
}
