// import { NextResponse } from 'next/server'
// import type { NextRequest } from 'next/server'
 
// // This function can be marked `async` if using `await` inside
// export default function proxy(request: NextRequest) {
   
//     const path  = request.nextUrl.pathname

//     const isPublicPath = path==='/login' || path==='/register'

//     const token = request.cookies.get("accessToken")?.value || ""

//     if(isPublicPath && token){
//         return NextResponse.redirect(new URL('/dashboard', request.url))
//     }
//     if(!isPublicPath && !token){
//         return NextResponse.redirect(new URL('/login', request.url))
//     }
// }
 
// // See "Matching Paths" below to learn more
// export const config = {
//   matcher: [
//     '/',
//     '/login',
//     '/register'
//   ],
// }


import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  const isPublicPath =
    path === "/login" || path === "/register" || path === "/";

  const token = request.cookies.get("accessToken")?.value;

  // Logged-in user trying to access login/register
  if (isPublicPath && token) {
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    );
  }

  // Not logged in user trying to access protected route
  if (!isPublicPath && !token) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  // ✅ VERY IMPORTANT
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",               // home
    "/login",
    "/register",
    "/dashboard/:path*",
    "/tasks/:path*",
    "/notes/:path*",
  ],
};
