import type { InputHTMLAttributes } from 'react';

import { cn } from '@/shared/utils/cn';

import './Input.css';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ className, id, label, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="input-field" htmlFor={inputId}>
      {label ? <span>{label}</span> : null}
      <input id={inputId} className={cn('input', className)} {...props} />
    </label>
  );
}
