import { ReactNode } from 'react';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { AccessDeniedScreen } from './AccessDeniedScreen';
import { Skeleton } from '@/components/ui/skeleton';

interface RequireAuthenticatedProps {
  children: ReactNode;
}

export function RequireAuthenticated({ children }: RequireAuthenticatedProps) {
  const { identity, loginStatus } = useInternetIdentity();

  const isAuthenticated = !!identity;
  const isInitializing = loginStatus === 'initializing';

  if (isInitializing) {
    return (
      <div className="container py-12 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid gap-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AccessDeniedScreen />;
  }

  return <>{children}</>;
}
