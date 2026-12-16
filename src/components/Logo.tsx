export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rmLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#rmLogoGrad)" />
      <rect x="14" y="38" width="7" height="12" rx="2" fill="#A7F3D0" fillOpacity="0.45" />
      <rect x="24" y="30" width="7" height="20" rx="2" fill="#A7F3D0" fillOpacity="0.7" />
      <path
        d="M20 17H45M20 24.5H45M31.5 17C36.5 17 40 20.2 40 24.5C40 29.2 36.2 32.5 30.5 32.5H24L39.5 47"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="17" r="3.5" fill="#34D399" />
    </svg>
  );
}
