import React from 'react';

const DiacoPayLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <g transform="translate(5, 5) scale(0.9)">
      {/* Griffin Body & Tail */}
      <path d="M 45,60 C 40,75 30,85 20,85 C 10,85 5,75 5,65 C 5,55 15,50 25,55" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 45,60 C 55,58 65,50 70,40" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Griffin Legs */}
      <path d="M 40,80 C 35,85 30,82 30,75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 48,78 C 43,83 38,80 38,73" strokeLinecap="round" strokeLinejoin="round" />

      {/* Griffin Wings */}
      <path d="M 50,30 C 40,20 30,25 25,40" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 55,32 C 45,22 35,27 30,42" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 60,35 C 50,25 40,30 35,45" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 50,30 C 60,25 70,30 75,45" strokeLinecap="round" strokeLinejoin="round" />

      {/* Griffin Head */}
      <path d="M 70,40 C 75,30 85,28 90,35 C 95,42 90,50 85,50" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 90,35 C 92,33 95,34 94,37" strokeLinecap="round" strokeLinejoin="round" />

      {/* Arrow */}
      <path d="M 20,60 L 80,20" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 80,20 L 75,25" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 80,20 L 70,22" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

export default DiacoPayLogo;
