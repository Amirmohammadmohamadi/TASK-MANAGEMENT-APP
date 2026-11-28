import { NextResponse , NextRequest  } from "next/server";


export function middleware (request:NextRequest) {
    const authToken = request.cookies.get("auth_token")?.value;
    const { pathname } = request.nextUrl;

    console.log("request:",request);

    const redirectIfLoggedIn = pathname === "/" || pathname.startsWith("/login") || pathname.startsWith("/signup");

    if(authToken && redirectIfLoggedIn) {
        return NextResponse.redirect(new URL("/dashboard",request.url))
    }

    const publicPaths = ["/login","signup"];
    if(!authToken && publicPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.next();
    }

    if(!authToken && pathname === "/") {
        return NextResponse.redirect(new URL("/loginPage",request.url));
    }

    return NextResponse.next();
};

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico).*)',
    ],
};

