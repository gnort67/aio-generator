export default function Logo({ size = 32, showText = true, className = "" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <defs>
          <linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="55%" stopColor="#4338CA" />
            <stop offset="100%" stopColor="#0E7490" />
          </linearGradient>
          <linearGradient id="logo-spark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#FB923C" />
          </linearGradient>
        </defs>
        <rect width="512" height="512" rx="112" fill="url(#logo-bg)" />
        <g transform="translate(256,256)">
          <g stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round">
            <line x1="0" y1="-118" x2="0" y2="118" />
            <line x1="-102" y1="-59" x2="102" y2="59" />
            <line x1="-102" y1="59" x2="102" y2="-59" />
          </g>
          <circle r="30" fill="url(#logo-spark)" />
        </g>
      </svg>
      {showText && (
        <span className="font-bold tracking-tight text-zinc-900 dark:text-white text-base leading-none">
          AIO Generator
        </span>
      )}
    </div>
  );
}
