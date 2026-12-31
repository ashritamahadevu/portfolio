export default function Heading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-sans text-[clamp(2.5rem,7vw,6.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.04em] ${className}`}>
      {children}
    </h2>
  );
}
