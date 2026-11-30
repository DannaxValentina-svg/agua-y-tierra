export function Eyebrow({
  children,
  align,
  justify,
  line = true,
}: {
  children: string;
  align?: "right";
  justify?: "center";
  /** Show the short decorative rule next to the text. */
  line?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-[0.6em] font-label text-[0.76rem] font-bold uppercase tracking-[0.18em] text-accent mb-[0.9rem] ${
        align === "right" ? "sm:flex-row-reverse" : ""
      } ${justify === "center" ? "justify-center" : ""}`}
    >
      {line && <span aria-hidden className="h-px w-[1.8em] bg-accent opacity-70" />}
      {children}
    </p>
  );
}
