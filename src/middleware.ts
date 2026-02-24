import createMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { defaultLocale, locales } from '@/i18n/config';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
});

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get('access_token');
  const pathname = request.nextUrl.pathname;
  
  // Extract locale from pathname
  const pathSegments = pathname.split('/').filter(Boolean);
  const firstSegment = pathSegments[0];
  const hasLocale = locales.includes(firstSegment as any);
  const locale = hasLocale ? firstSegment : defaultLocale;
  
  // Remove locale from pathname for route checking
  const pathWithoutLocale = hasLocale 
    ? '/' + pathSegments.slice(1).join('/')
    : pathname;
  
  const isAuthPage = pathWithoutLocale === '/login' || pathname.includes('/login');
  const isApiRoute = pathname.startsWith('/api') || pathname.startsWith('/_next');
  const isPublicRoute = pathname === '/' || pathWithoutLocale === '/';

  // Allow API routes and Next.js internal routes
  if (isApiRoute) {
    return NextResponse.next();
  }

  // Handle root redirect
  if (pathname === '/') {
    return NextResponse.redirect(new URL(`/${defaultLocale}/dashboard`, request.url));
  }

  // If no locale in path, add it
  if (!hasLocale && !isApiRoute) {
    return NextResponse.redirect(new URL(`/${defaultLocale}${pathname}`, request.url));
  }

  // Handle i18n routing first
  const response = intlMiddleware(request);

  // Redirect to login if not authenticated and trying to access protected route
  if (!accessToken && !isAuthPage && !isPublicRoute) {
    return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }

  // Redirect to dashboard if authenticated and trying to access login
  if (accessToken && isAuthPage) {
    return NextResponse.redirect(new URL(`/${locale}/dashboard`, request.url));
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
