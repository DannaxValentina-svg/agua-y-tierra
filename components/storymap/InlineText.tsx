import { Fragment } from "react";

const TOKEN_PATTERN = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;

/**
 * Renders a small markdown-like subset (**bold**, *italic*) from the JSON
 * content as real elements, so editors can emphasize text without writing JSX.
 */
export function InlineText({ text }: { text: string }) {
  const parts = text.split(TOKEN_PATTERN);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <em key={index} className="font-display italic text-ink">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
