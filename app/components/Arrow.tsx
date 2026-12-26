const Arrow = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 16 16"
    className={`h-3.5 w-3.5 shrink-0 ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden
  >
    <path d="M3.5 12.5l9-9M5 3.5h7.5V11" />
  </svg>
);

export default Arrow;
