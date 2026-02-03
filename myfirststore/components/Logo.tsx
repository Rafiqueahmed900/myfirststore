import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light';
}

const Logo: React.FC<LogoProps> = ({ className = "h-10 w-auto", variant = 'default' }) => {
  // Primary color is Radiant Gold (#D4AF37) for both default and light variants 
  // to maintain the "Billionaire Tier" consistency on dark backgrounds.
  const primaryColor = "#D4AF37"; 
  const secondaryColor = "#A0A0A0"; // Slate Grey for subtitle

  return (
    <svg 
      viewBox="0 0 320 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="rBay Architectural Logo"
    >
      {/* The Architectural 'rB' Block Monogram */}
      <g>
        {/* Geometric 'r' Block */}
        <path 
          d="M10 30 H35 V90 H10 V30 Z" 
          fill={primaryColor} 
        />
        <path 
          d="M35 30 H60 C70 30 75 35 75 45 V50 H55 V45 H35 V30" 
          fill={primaryColor} 
        />
        
        {/* Geometric 'B' Block - Interlocked */}
        <path 
          d="M85 10 H115 C135 10 145 20 145 35 C145 42 140 48 130 50 C140 52 145 58 145 70 C145 85 135 90 115 90 H85 V10 Z M105 28 V42 H115 C122 42 122 28 115 28 H105 Z M105 58 V72 H115 C122 72 122 58 115 58 H105 Z" 
          fill={primaryColor} 
        />
      </g>

      {/* Brand Typography */}
      <text 
        x="170" 
        y="68" 
        fontFamily="'Montserrat', sans-serif" 
        fontWeight="800" 
        fontSize="48" 
        fill={primaryColor} 
        letterSpacing="0.05em"
      >
        rBAY
      </text>
      
      <text 
        x="172" 
        y="88" 
        fontFamily="'Inter', sans-serif" 
        fontWeight="600" 
        fontSize="11" 
        fill={secondaryColor} 
        letterSpacing="0.35em"
        className="uppercase"
      >
        Store
      </text>
    </svg>
  );
};

export default Logo;