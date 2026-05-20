import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/shared/utils/cn';

import './Button.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

export function Button({
  className,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn('button', `button--${variant}`, className)}
      type={type}
      {...props}
    />
  );
}
