interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#0B2545" />
      <path
        d="M8.5 14.5C11.3 12 14.2 12 17 14.5C19.8 17 22.7 17 25.5 14.5C26.5 13.6 27.3 13.2 28 13.1"
        stroke="#F8FAFC"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M7 20.5C10.1 17.7 13.4 17.7 16.5 20.5C19.6 23.3 22.9 23.3 26 20.5C27.2 19.4 28.2 19 29 19"
        stroke="#00A8E8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M11 25.5C13.3 23.7 15.7 23.7 18 25.5C20.3 27.3 22.7 27.3 25 25.5"
        stroke="#00A8E8"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
