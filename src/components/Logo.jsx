export default function Logo({ className = '' }) {
  return (
    <div className={`logo-wrap ${className}`} aria-hidden>
      <svg className="logo-svg" viewBox="0 0 420 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DaySheetPro">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#1DB954" />
            <stop offset="50%" stopColor="#17b85a" />
            <stop offset="100%" stopColor="#0ea84b" />
          </linearGradient>
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#000" floodOpacity="0.45" />
          </filter>
        </defs>

        <text className="logo-text" x="8" y="52" fontFamily="cursive, Arial" fontWeight="700" fontSize="48" fill="url(#g1)" filter="url(#softShadow)">
          DaySheetPro
        </text>
      </svg>
    </div>
  )
}
