import React from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export const inputBaseClass =
  'w-full min-h-[44px] rounded-xl border border-[#DCE8E2] bg-white px-4 py-2.5 text-[15px] text-[#0F1B2D] placeholder:text-[#7A8AA0] transition-colors focus:border-[#0E8A8F] focus:outline-none focus:ring-2 focus:ring-[#0E8A8F]/20 aria-[invalid=true]:border-[#C62828] aria-[invalid=true]:focus:ring-[#C62828]/20';

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  required = false,
  error,
  hint,
  children,
  className = '',
}) => {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#071B3A] mb-1.5"
      >
        {label}
        {required && (
          <span className="text-[#C62828] ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-[#475870]">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs font-medium text-[#C62828]"
        >
          {error}
        </p>
      )}
    </div>
  );
};
