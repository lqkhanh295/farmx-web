'use client';

import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  perm?: string;
  permissions?: string[];
  isAuthenticated?: boolean;
  fallback?: ReactNode;
  children: ReactNode;
}

export function ProtectedRoute({
  perm,
  permissions = [],
  isAuthenticated = false,
  fallback = null,
  children,
}: ProtectedRouteProps) {
  if (!isAuthenticated) {
    return <>{fallback}</>;
  }
  if (perm && !permissions.includes(perm) && !permissions.includes('*')) {
    return <>{fallback}</>;
  }
  return <>{children}</>;
}
