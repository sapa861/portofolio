interface LogoProps {
  className?: string;
}

export function JavaScriptLogo({ className = "w-3.5 h-3.5" }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path
        d="M6.5 17.5c.3.5.7.8 1.4.8.8 0 1.3-.4 1.3-1.3V10H11v7c0 1.8-1 2.7-2.8 2.7-1.4 0-2.3-.7-2.7-1.7l1-.5zm7.2-.2c.5.4 1.1.7 1.8.7.8 0 1.2-.4 1.2-.9 0-.6-.5-.8-1.5-1.2-1.4-.5-2.2-1.2-2.2-2.3 0-1.4 1.1-2.4 2.8-2.4 1.2 0 2 .4 2.5 1.2l-1 .7c-.3-.5-.7-.7-1.5-.7-.7 0-1.1.4-1.1.8 0 .5.4.7 1.4 1.1 1.5.5 2.3 1.2 2.3 2.5 0 1.5-1.2 2.5-3 2.5-1.4 0-2.3-.5-2.9-1.4l1.2-.7z"
        fill="#000000"
      />
    </svg>
  );
}

export function FigmaLogo({ className = "w-3 h-3.5" }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 38 57" fill="none" aria-hidden="true">
      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

export function LaravelLogo({ className = "w-3.5 h-3.5" }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21.2 5.6L12.5.6c-.4-.2-.8-.2-1.2 0L2.8 5.6c-.5.3-.8.8-.8 1.4v10c0 .6.3 1.1.8 1.4l8.5 5c.4.2.8.2 1.2 0l8.7-5.1c.5-.3.8-.8.8-1.4V7c0-.6-.3-1.1-.8-1.4zM12 2.8l7 4.1-3.1 1.8-6.9-4.1 3-1.8zM4.1 7.6l6.9 4.1v7.6l-6.9-4V7.6zm8.9 11.7v-7.6l3-1.8v3.4c0 .6.3 1.1.8 1.4l1.2.7-5 2.9zm6.9-5.1l-1.9-1.1v-3.4l1.9-1.1v5.6z"
        fill="#FF2D20"
      />
    </svg>
  );
}

export function PhpLogo({ className = "w-4 h-3" }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="16" y="4" rx="4" fill="#777BB4" />
      <path
        d="M5 8h2c.8 0 1.4.3 1.4 1 0 .8-.6 1.1-1.4 1.1h-.9l-.3 1.9H4.7L5 8zm1.3 1.4h.6c.4 0 .6-.1.6-.4 0-.2-.2-.3-.6-.3h-.5l-.1.7zm4.3-1.4h1.1l-.3 1.8h1.1l.3-1.8h1.1l-.8 4H13l.3-1.5h-1.1l-.3 1.5H10l.6-4zm5.5 0h2c.8 0 1.4.3 1.4 1 0 .8-.6 1.1-1.4 1.1h-.9l-.3 1.9h-1.1l.3-4zm1.3 1.4h.6c.4 0 .6-.1.6-.4 0-.2-.2-.3-.6-.3h-.5l-.1.7z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function UiUxLogo({ className = "w-3.5 h-3.5" }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}

export function WebDevLogo({ className = "w-3.5 h-3.5" }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
