export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-mono font-bold tracking-[0.15em] ${className}`}
    >
      <span className="relative inline-block text-accent text-[1.02em] leading-none font-extrabold">
        K
        <span className="absolute inset-x-0 -bottom-[2px] block h-[1.5px] bg-accent" />
      </span>
      <span className="text-[0.9em]">VLAR</span>
    </span>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center font-mono font-bold text-accent ${className}`}
    >
      K
    </span>
  );
}
