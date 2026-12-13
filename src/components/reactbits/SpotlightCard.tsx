interface SpotlightCardProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
