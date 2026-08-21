export default function Logo({ className = '', size = 42 }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        {/* Circle badge */}
        <circle cx="32" cy="32" r="30" fill="#0F766E" />
        <circle cx="32" cy="32" r="26" fill="#0B1220" />

        {/* Letter I */}
        <rect x="17" y="17" width="6.5" height="30" rx="3.25" fill="#F8FAFC" />

        {/* Letter H */}
        <rect x="29.5" y="17" width="6.5" height="30" rx="3.25" fill="#F8FAFC" />
        <rect x="45.5" y="17" width="6.5" height="30" rx="3.25" fill="#5EEAD4" />
        <rect x="29.5" y="28.75" width="22.5" height="6.5" rx="3.25" fill="#5EEAD4" />
      </svg>
      <span className="sr-only">Ibrahim Hassouna Home</span>
    </span>
  );
}
