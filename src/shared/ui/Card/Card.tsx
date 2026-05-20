import type { PropsWithChildren } from 'react';

import { cn } from '@/shared/utils/cn';

import './Card.css';

type CardProps = PropsWithChildren<{
  title?: string;
  className?: string;
}>;

export function Card({ children, className, title }: CardProps) {
  return (
    <article className={cn('card', className)}>
      {title ? <h3>{title}</h3> : null}
      {children}
    </article>
  );
}
