import type { PullQuote as PullQuoteContent } from "@/lib/storymap/types";
import { InlineText } from "./InlineText";

export function PullQuote({ quote, align }: { quote: PullQuoteContent; align?: "right" }) {
  return (
    <p
      className={`mt-[1.4rem] font-display text-[1.3rem] italic leading-[1.3] text-agua-2 ${
        align === "right"
          ? "border-l-[3px] border-accent pl-4 sm:border-l-0 sm:border-r-[3px] sm:pl-0 sm:pr-4"
          : "border-l-[3px] border-accent pl-4"
      }`}
    >
      <InlineText text={quote.text} />
      <cite className="mt-2 block text-[0.84rem] font-body not-italic text-muted">
        {quote.cite}
      </cite>
    </p>
  );
}
