import Icon from "./Icon";

interface EmptyStateProps {
  icon?: string;
  title: string;
  text: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function EmptyState({
  icon = "empty",
  title,
  text,
  ctaLabel,
  ctaHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mb-4">
        <Icon name={icon} size={32} className="text-ink-faint" />
      </div>
      <h3 className="text-lg font-semibold text-ink mb-2">{title}</h3>
      <p className="text-ink-muted max-w-md">{text}</p>
      {ctaLabel && ctaHref && (
        <a
          href={ctaHref}
          className="mt-6 px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors font-medium"
        >
          {ctaLabel}
        </a>
      )}
    </div>
  );
}
