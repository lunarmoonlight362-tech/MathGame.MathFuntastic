import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-serif font-bold transition-all transform active:scale-95 shadow-md border-2 tracking-wide";
  
  const variants = {
    primary: "bg-primary border-white text-white hover:bg-red-300 hover:shadow-lg hover:-translate-y-1", 
    secondary: "bg-secondary border-white text-white hover:bg-green-300", 
    outline: "bg-white border-primary text-primary hover:bg-primary hover:text-white"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};