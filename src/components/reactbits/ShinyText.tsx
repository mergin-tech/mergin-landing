interface ShinyTextProps {
  text: string;
  variant?: 'dark' | 'light';
  className?: string;
}

export function ShinyText({
  text,
  variant = 'dark',
  className = '',
}: ShinyTextProps) {
  return (
    <span
      className={`${
        variant === 'dark' ? 'mergin-shiny-dark' : 'mergin-shiny-light'
      } ${className}`}
    >
      {text}
    </span>
  );
}
