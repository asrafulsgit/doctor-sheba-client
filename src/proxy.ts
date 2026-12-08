import { NextResponse, type NextRequest } from "next/server";
import {
  canRoleAccess,
  getDeniedRedirect,
  getRoleHome,
  isAuthRoute,
  isAuthenticatedRoute,
  isPublicRoute,
  isStaticAsset,
  matchProtectedRoute,
} from "./proxyHelpers/matcher";
import { COOKIE_NAMES } from "./proxyHelpers/config";
import { decodeJWT, JWTPayload } from "./proxyHelpers/jwt";
import {
  attemptTokenRefresh,
  clearAuthCookies,
} from "./proxyHelpers/refresh-token";
import { UserRole } from "./types/user";

export async function proxy(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;

  // 1. Skip static assets entirely
  if (isStaticAsset(pathname)) {
    return NextResponse.next();
  }

  // 2. Base response that will be modified and returned
  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  // 3. Public routes — pass through unconditionally
  if (isPublicRoute(pathname)) {
    return response;
  }

  // 4. Parse tokens from cookies
  const accessTokenRaw = request.cookies.get(COOKIE_NAMES.ACCESS_TOKEN)?.value;
  const refreshTokenRaw = request.cookies.get(
    COOKIE_NAMES.REFRESH_TOKEN,
  )?.value;

  let authObject: {
    payload: JWTPayload | null;
    verification: boolean;
  } = accessTokenRaw
    ? decodeJWT(accessTokenRaw, COOKIE_NAMES.ACCESS_TOKEN)
    : { payload: null, verification: false };

  console.log("AUTH DEBUG:", {
    pathname,
    hasAccessToken: !!accessTokenRaw,
    hasRefreshToken: !!refreshTokenRaw,
    accessTokenValid: authObject.verification,
    accessTokenPayload: authObject.payload,
  });
  // 5. Token refresh pipeline
  //    Trigger if: access token is fully expired or not found but we have a refresh token
  if (!authObject.verification && refreshTokenRaw) {
    const jwtDecoded = decodeJWT(refreshTokenRaw, COOKIE_NAMES.REFRESH_TOKEN);
    const refreshResult = await attemptTokenRefresh(refreshTokenRaw);
    console.log("REFRESH DEBUG:", {
      refreshTokenValid: jwtDecoded.verification,
      refreshTokenPayload: jwtDecoded.payload,
    });
    if (
      jwtDecoded.verification &&
      refreshResult.success &&
      refreshResult.cookies
    ) {
      authObject.verification = refreshResult.success;
      authObject.payload = jwtDecoded.payload;

      for (const c of refreshResult.cookies) {
        response.headers.append("set-cookie", c);
      }
    } else {
      clearAuthCookies(response);
      authObject.verification = false;
    }
  }

  const userRole = authObject?.payload?.role;

  // 6. Auth routes — redirect logged-in users to their dashboard
  if (isAuthRoute(pathname)) {
    if (authObject && userRole) {
      const dest = getRoleHome(userRole as UserRole);
      return buildRedirect(request, dest, response);
    }
    // Not authenticated → allow access to login/register.
    return response;
  }

  // 7. Authenticated routes (any role) - require login but allow any role
  if (isAuthenticatedRoute(pathname)) {
    if (!authObject.verification || !userRole) {
      // Not authenticated → redirect to login
      return redirectToLogin(request, response);
    }
    // Authenticated → allow access regardless of role
    return response;
  }

  // 8. Protected route guard
  const routeConfig = matchProtectedRoute(pathname);

  if (routeConfig) {
    // Not authenticated → redirect to login with return URL
    if (!authObject.verification || !userRole) {
      return redirectToLogin(request, response);
    }

    // Authenticated but wrong role → redirect to their own dashboard
    if (!canRoleAccess(userRole as UserRole, routeConfig)) {
      const dest = getDeniedRedirect(userRole as UserRole, routeConfig);
      return buildRedirect(request, dest, response);
    }

    return response;
  }

  return response;
}

function redirectToLogin(
  request: NextRequest,
  sourceResponse: NextResponse,
): NextResponse {
  const loginUrl = new URL("/auth/login", request.url);
  loginUrl.searchParams.set(
    "redirect",
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
  );

  return buildRedirect(request, loginUrl.toString(), sourceResponse);
}

// Redirect helper — preserves security headers

function buildRedirect(
  request: NextRequest,
  destination: string,
  sourceResponse: NextResponse,
): NextResponse {
  const url = new URL(destination, request.url).toString();

  const redirectResponse = NextResponse.redirect(url);

  // Copy security headers + request ID onto the redirect response
  sourceResponse.headers.forEach((value, key) => {
    redirectResponse.headers.set(key, value);
  });

  return redirectResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?|ttf|map)$).*)",
  ],
};
