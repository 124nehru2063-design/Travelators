import type { ReactNode } from 'react';
import { Icons } from '@/components/icons';
import Link from 'next/link';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary">
      <div className="w-full max-w-md p-8">
        <div className="mb-8 flex justify-center">
            <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold text-primary">
                <Icons.logo className="h-8 w-8" />
                <span className="font-headline">Walkway Station</span>
            </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
