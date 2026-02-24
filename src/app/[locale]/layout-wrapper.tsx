'use client';

import { usePathname } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useEffect, useState } from 'react';

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname?.includes('/login');
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    // Check if access token exists
    const checkToken = () => {
      const cookies = document.cookie.split(';');
      const hasAccessToken = cookies.some(cookie => 
        cookie.trim().startsWith('access_token=')
      );
      setHasToken(hasAccessToken);
    };
    
    checkToken();
    // Check periodically
    const interval = setInterval(checkToken, 1000);
    return () => clearInterval(interval);
  }, []);

  // Don't show sidebar on login page
  if (isLoginPage || !hasToken) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex-1" />
            <LanguageSwitcher />
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
