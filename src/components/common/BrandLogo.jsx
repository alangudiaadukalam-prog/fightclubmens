export default function BrandLogo({ size = 'lg', className = '' }) {
  return (
    <span className={`fc-brand-wordmark fc-brand-wordmark--${size} ${className}`.trim()}>
      FIGHTCLUB
    </span>
  );
}
