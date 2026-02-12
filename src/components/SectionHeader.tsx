type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-display text-3xl font-semibold text-ink">{title}</h2>
      {subtitle ? <p className="text-sm text-black/60">{subtitle}</p> : null}
    </div>
  );
}
