import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 text-[1.05rem] font-semibold tracking-tight text-fg"
      aria-label="ZaslužimVeč – domov"
    >
      <span aria-hidden="true" className="relative inline-block size-6 rounded-full bg-accent-luminous">
        <span className="absolute inset-[5px] rounded-full bg-surface" />
      </span>
      <span>
        Zaslužim<span className="text-gradient">Več</span>
      </span>
    </Link>
  );
}
