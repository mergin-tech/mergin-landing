interface GlareHoverProps {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}

export function GlareHover({
  children,
  tone = 'light',
  className = '',
}: GlareHoverProps) {
  return (
    <div
      className={`mergin-glare-target ${
        tone === 'dark' ? 'mergin-glare-dark' : ''
      } ${className}`}
    >
      <span className="mergin-glare-beam" aria-hidden="true" />
      {children}
    </div>
  );
}
