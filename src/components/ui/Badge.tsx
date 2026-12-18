interface BadgeProps {
  children: React.ReactNode;
  dark?: boolean;
}

export function Badge({ children, dark = false }: BadgeProps) {
  return (
    <span
      className={`inline-block border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
        dark ? 'border-ivory/30 text-ivory/80' : 'border-gold/50 text-gold-dark'
      }`}
    >
      {children}
    </span>
  );
}
