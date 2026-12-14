/**
 * Realistic crimson wax seal with gold-embossed 8-point Christmas star.
 */
export default function WaxSeal({ broken, onClick }) {
  return (
    <button
      type="button"
      className={`wax-seal ${broken ? 'wax-seal--broken' : ''}`}
      onClick={onClick}
      aria-label="Abrir sobre con sello de lacre"
    >
      <svg viewBox="0 0 100 100" className="wax-seal__svg" aria-hidden="true">
        <defs>
          <radialGradient id="waxGrad" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#b8323c" />
            <stop offset="55%" stopColor="#861b25" />
            <stop offset="100%" stopColor="#560d15" />
          </radialGradient>
          <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5dfa2" />
            <stop offset="50%" stopColor="#d4af5a" />
            <stop offset="100%" stopColor="#a67c2e" />
          </linearGradient>
        </defs>

        {/* Organic melted wax outer silhouette */}
        <path
          d="M50,4 C60,3 69,7 76,12 C84,17 92,25 94,36 C97,46 95,58 91,68 C87,78 78,89 67,93 C56,97 44,96 33,92 C22,88 12,80 8,69 C4,58 5,45 8,34 C11,23 20,13 30,8 C38,4 44,5 50,4 Z"
          fill="url(#waxGrad)"
          stroke="#460910"
          strokeWidth="1.5"
        />

        {/* Pressed inner ring */}
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="none"
          stroke="#4d0b12"
          strokeWidth="2.2"
          opacity="0.7"
        />
        <circle
          cx="50"
          cy="50"
          r="32"
          fill="none"
          stroke="url(#goldFoil)"
          strokeWidth="0.9"
          opacity="0.75"
        />

        {/* Embossed Christmas star */}
        <path
          d="M50,24 L53.8,43.2 L73,47 L53.8,50.8 L50,70 L46.2,50.8 L27,47 L46.2,43.2 Z"
          fill="url(#goldFoil)"
        />
        <path
          d="M50,34 L51.8,45.2 L63,47 L51.8,48.8 L50,60 L48.2,48.8 L37,47 L48.2,45.2 Z"
          fill="#fff3cf"
          opacity="0.45"
        />
        <circle cx="50" cy="47" r="2.6" fill="#f9e6b3" />

        {/* Subtle specular highlight */}
        <ellipse
          cx="36"
          cy="30"
          rx="10"
          ry="5"
          transform="rotate(-28 36 30)"
          fill="#ffffff"
          opacity="0.16"
        />
      </svg>
    </button>
  )
}
