import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  let authenticated = false;
  //authenticated = true;

  if (request.nextUrl.pathname.startsWith("/dashboard") && !authenticated) {
    console.log("Acesso negado");
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}
