import { NextResponse, type NextRequest } from "next/server";
import { route } from "@/lib/hosts";

// Shows an app's page at its own address, such as clipomac.app4arc.com, and sends visitors of old addresses to the new ones.
export function proxy(req: NextRequest) {
  const { gone, moved, show } = route(req.headers.get("host"), req.nextUrl.pathname);
  if (gone) return new NextResponse("There is nothing at this address.", { status: 404 });
  if (moved) return NextResponse.redirect(moved + req.nextUrl.search, 307);
  return show ? NextResponse.rewrite(new URL(show + req.nextUrl.search, req.url)) : NextResponse.next();
}

export const config = { matcher: ["/((?!_next/).*)"] };
