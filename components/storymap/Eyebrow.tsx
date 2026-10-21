export function Eyebrow({
  children,
  align,
  justify,
}: {
  children: string;
  align?: "right";
  justify?: "center";
}) {
  return (
    <p
      className={`flex items-center gap-[0.6em] text-[0.76rem] font-bold uppercase tracking-[0.18em] text-accent mb-[0.9rem] ${
        align === "right" ? "sm:flex-row-reverse" : ""
      } ${justify === "center" ? "justify-center" : ""}`}
    >
      <span aria-hidden className="h-px w-[1.8em] bg-accent opacity-70" />
      {children}
    </p>
  );
}
