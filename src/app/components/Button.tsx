import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[16px] py-[8px] rounded-[100px] shrink-0 transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-[#e6642f]',
    secondary: 'bg-[#4f2c1d]',
    outline: 'bg-transparent border-2 border-[#4f2c1d]',
  };

  const textStyles = {
    primary: 'text-[#fff6e9]',
    secondary: 'text-[#fff6e9]',
    outline: 'text-[#4f2c1d]',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      <p
        className={`font-['Newsreader:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 ${textStyles[variant]} text-[16px] whitespace-nowrap`}
      >
        {children}
      </p>
    </button>
  );
}
