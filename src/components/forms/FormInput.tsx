'use client';

import { forwardRef } from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  register?: UseFormRegisterReturn;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, register, className = '', ...props }, ref) => {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
        <input
          {...register}
          {...props}
          ref={ref}
          className={`input ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
        />
        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';
