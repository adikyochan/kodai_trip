import React from 'react';

interface BrutalistButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const BrutalistButton: React.FC<BrutalistButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  fullWidth = false,
  ...props 
}) => {
  // Cleaner base styles: thinner borders, no default heavy shadow, smoother tracking animation
  const baseStyles = "font-display uppercase font-bold py-3 px-6 border border-white transition-all duration-300 active:scale-95 text-sm md:text-base tracking-[0.2em] hover:tracking-[0.3em] relative overflow-hidden group";
  
  const variants = {
    // High contrast clean look
    primary: "bg-white text-black border-white bg-neon-purple text-white border-neon-purple",
    secondary: "bg-transparent text-white border-white bg-white text-black",
    outline: "bg-transparent text-neon-purple border-neon-purple bg-neon-purple text-black"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2 p-3 border-black text-black border-2">{children}</span>
    </button>
  );
};