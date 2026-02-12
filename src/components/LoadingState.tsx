type LoadingStateProps = {
  label?: string;
};

export default function LoadingState({
  label = "Loading data...",
}: LoadingStateProps) {
  return (
    <div className="flex items-center gap-3 rounded-3xl border border-black/5 bg-white/70 px-6 py-4 shadow-sm">
      <span className="h-2 w-2 animate-ping rounded-full bg-accent" />
      <span className="text-sm font-medium text-black/70">{label}</span>
    </div>
  );
}
