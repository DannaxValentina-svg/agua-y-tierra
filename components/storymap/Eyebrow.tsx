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
      className={`flex items-center gap-[0.6em] font-label text-[0.76rem] font-bold uppercase tracking-[0.18em] text-accent mb-[0.9rem] ${
        align === "right" ? "sm:flex-row-reverse" : ""
      } ${justify === "center" ? "justify-center" : ""}`}
    >
      {children}
    </p>
  );
}
