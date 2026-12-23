export function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span className={`eyebrow${light ? " eyebrow-light" : ""}`}>
      <span className="eyebrow-rule" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`section-heading${light ? " section-heading-light" : ""} ${className}`}
    >
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
