import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Section({ children, className, size = 'md' }: SectionProps) {
  const sizeClasses = {
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16',
  };

  return (
    <section className={cn('w-full', sizeClasses[size], className)}>
      <div className="container">
        {children}
      </div>
    </section>
  );
}
