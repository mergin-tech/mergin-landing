interface GlareHoverProps {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}

export function GlareHover({ children, className = '' }: GlareHoverProps) {
  return <div className={`mergin-glare-target ${className}`}>{children}</div>;
}
