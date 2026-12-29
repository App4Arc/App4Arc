import { NextResponse, type NextRequest } from "next/server";
import { movedUrl } from "@/lib/hosts";

// Sends visitors of the old addresses, such as clipomac.app4arc.mahmudulmashrafe.com, to the new one.
export function proxy(req: NextRequest) {
  const moved = movedUrl(req.headers.get("host"), req.nextUrl.pathname);
  return moved ? NextResponse.redirect(moved + req.nextUrl.search, 307) : NextResponse.next();
}

export const config = { matcher: ["/((?!_next/).*)"] };
