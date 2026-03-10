import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
        {label && (
          <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4f2c1d] text-[14px] w-full">
            <p className="leading-[normal]">{label}</p>
          </div>
        )}
        <div className="min-h-[50px] relative rounded-[8px] shrink-0 w-full">
          <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
            <input
              ref={ref}
              {...props}
              className={`w-full h-full px-[12px] bg-transparent font-['Poppins:Regular',sans-serif] text-[14px] text-[#4f2c1d] placeholder:text-[#a65110] outline-none ${className}`}
            />
          </div>
          <div
            aria-hidden="true"
            className={`absolute border-2 ${
              error ? 'border-red-500' : 'border-[#4f2c1d]'
            } border-solid inset-0 pointer-events-none rounded-[8px]`}
          />
        </div>
        {error && (
          <p className="text-red-500 text-[12px] font-['Poppins:Regular',sans-serif]">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
