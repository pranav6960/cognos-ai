// src/components/shared/PageTitle.tsx
import type { ReactNode } from 'react';

interface PageTitleProps {
  children: ReactNode;
  className?: string;
}

export default function PageTitle({ children, className = '' }: PageTitleProps) {
  return (
    <h1 className={`text-3xl font-bold tracking-tight text-foreground mb-8 ${className}`}>
      {children}
    </h1>
  );
}
