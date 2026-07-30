interface PageHeadingProps {
  title: string;
  subtitle?: string;
}

export default function PageHeading({ title, subtitle }: PageHeadingProps) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-ink">{title}</h1>
      {subtitle && (
        <p className="mt-2 text-ink-muted">{subtitle}</p>
      )}
    </div>
  );
}
