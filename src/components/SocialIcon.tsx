interface SocialIconProps {
  path: string;
  className?: string;
}

/** リンク先サービスのロゴ。色は親の文字色（currentColor）に合わせる。名前は親のリンク側で伝える */
export function SocialIcon({ path, className = 'w-4 h-4' }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
