import { NextRequest, NextResponse } from 'next/server';

const SESSION_COOKIE_NAME = 'biotwin_session_v3';

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const requireStrictAuth = process.env.BIOTWIN_REQUIRE_AUTH === 'true';

  if (pathname.startsWith('/app') && requireStrictAuth) {
    const isDemoParam = searchParams.get('demo') === '1';
    const hasSession = Boolean(req.cookies.get(SESSION_COOKIE_NAME)?.value);
    if (!hasSession && !isDemoParam) {
      const loginUrl = req.nextUrl.clone();
      loginUrl.pathname = '/login';
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/app/:path*'],
};
