export function IslamicPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-5">
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="islamic-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path
              d="M50 0 L60 20 L80 20 L65 32 L72 52 L50 40 L28 52 L35 32 L20 20 L40 20 Z"
              fill="currentColor"
              className="text-primary"
            />
            <circle cx="50" cy="70" r="8" fill="currentColor" className="text-primary" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
      </svg>
    </div>
  )
}
