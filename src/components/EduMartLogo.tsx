import React from 'react';

interface EduMartLogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
}

export const EduMartLogo: React.FC<EduMartLogoProps> = ({
  className = '',
  showText = true,
  size = 'md',
  onClick,
}) => {
  const sizeMap = {
    sm: { icon: 28, text: 'text-lg' },
    md: { icon: 38, text: 'text-2xl' },
    lg: { icon: 52, text: 'text-3xl' },
    xl: { icon: 84, text: 'text-5xl' },
  };

  const currentSize = sizeMap[size];

  return (
    <div
      id="edumart-brand-logo"
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 cursor-pointer select-none group transition-transform ${className}`}
    >
      <svg
        width={currentSize.icon}
        height={currentSize.icon * 1.15}
        viewBox="0 0 100 115"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm group-hover:scale-105 transition-transform"
      >
        <defs>
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="shieldGradRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>

        {/* Bag Handle */}
        <path
          d="M36 34 C36 16, 64 16, 64 34"
          stroke="url(#shieldGrad)"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="36" cy="34" r="3.5" fill="#1E40AF" />
        <circle cx="64" cy="34" r="3.5" fill="#7C3AED" />

        {/* Outer Shield Outline */}
        <path
          d="M50 110 C20 95, 12 60, 12 30 C35 30, 45 23, 50 18 C55 23, 65 30, 88 30 C88 60, 80 95, 50 110 Z"
          fill="url(#shieldGrad)"
        />
        
        {/* Inner Shield cutout */}
        <path
          d="M50 102 C26 89, 19 58, 19 35 C38 35, 46 29, 50 25 C54 29, 62 35, 81 35 C81 58, 74 89, 50 102 Z"
          fill="#FFFFFF"
        />

        {/* Mortarboard Graduation Cap */}
        <polygon points="50,38 74,48 50,58 26,48" fill="url(#shieldGradRight)" />
        <polygon points="50,38 74,48 50,49 26,48" fill="#3B82F6" opacity="0.3" />
        {/* Cap base & tassel */}
        <path
          d="M34 52 L34 60 C34 65, 66 65, 66 60 L66 52 Z"
          fill="url(#shieldGrad)"
        />
        <line x1="30" y1="49" x2="30" y2="62" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
        <circle cx="30" cy="63" r="2" fill="#60A5FA" />

        {/* Open Book Left & Right Pages */}
        {/* Left Page */}
        <path
          d="M48 64 L26 64 C26 64, 26 84, 48 89 Z"
          fill="#2563EB"
        />
        {/* Right Page */}
        <path
          d="M52 64 L74 64 C74 64, 74 84, 52 89 Z"
          fill="#7C3AED"
        />
        {/* Book spine line */}
        <line x1="50" y1="63" x2="50" y2="90" stroke="#FFFFFF" strokeWidth="2.5" />
        {/* Book bottom curve */}
        <path
          d="M26 86 Q50 94 74 86"
          stroke="#1E3A8A"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {showText && (
        <span
          className={`font-bold tracking-tight text-[#0B1E48] font-sans ${currentSize.text}`}
        >
          Edu<span className="text-[#1D4ED8]">Mart</span>
        </span>
      )}
    </div>
  );
};
