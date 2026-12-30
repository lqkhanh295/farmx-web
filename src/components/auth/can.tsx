'use client';

import type { ReactNode } from 'react';

interface CanProps {
  perm: string;
  permissions?: string[];
  fallback?: ReactNode;
  children: ReactNode;
}

export function Can({
  perm,
  permissions = [],
  fallback = null,
  children,
}: CanProps) {
  if (!permissions.includes(perm) && !permissions.includes('*')) {
    return <>{fallback}</>;
  }
  return <>{children}</>;
}
