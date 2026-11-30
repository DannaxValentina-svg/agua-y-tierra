import Image from "next/image";
import type { ThanksSectionContent } from "@/lib/storymap/types";

function Title({ content, onPhoto }: { content: ThanksSectionContent; onPhoto: boolean }) {
  return (
    <>
      <h2
        className={`font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-none ${
          onPhoto ? "drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]" : ""
        }`}
      >
        {content.title}
      </h2>
      {content.subtitle && (
        <p className="mx-auto mt-4 max-w-[34rem] text-[clamp(1.05rem,2.4vw,1.3rem)]">
          {content.subtitle}
        </p>
      )}
    </>
  );
}

/**
 * The last screen: just the title, large, alone over the river's mouth. With an image,
 * the photo fills the whole viewport (breaking out of the centered column)
 * and the title sits low over a soft dark gradient.
 */
export function ThanksSection({ content }: { content: ThanksSectionContent }) {
  if (!content.image) {
    return (
      // Alone over the river's mouth, which fills the screen here.
      <section className="relative z-[1] flex h-[100svh] items-center justify-center px-6 text-center text-[#faf6ec]">
        <Title content={content} onPhoto />
      </section>
    );
  }
  return (
    <section className="relative z-[1] ml-[calc(50%-50vw)] h-[100svh] w-screen overflow-hidden bg-agua-2">
      <Image
        src={content.image.src}
        alt={content.image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/70 via-black/30 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-[12svh] px-6 text-center text-[#faf6ec]">
        <Title content={content} onPhoto />
      </div>
    </section>
  );
}
