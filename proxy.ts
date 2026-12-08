import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-fastlink-locale", "zh-CN");
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = { matcher: ["/zh/:path*"] };
