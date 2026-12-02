type BrandLogoProps = {
  className?: string;
};

export default function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg
      className={className}
      viewBox="920 0 1107 1490"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <image
        href="/yaseen-art-decor-logo.png"
        x="0"
        y="0"
        width="3083"
        height="2452"
      />
    </svg>
  );
}
