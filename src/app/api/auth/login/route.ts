import { scalekit } from "@/lib/scalekit";
import { NextRequest, NextResponse } from "next/server";

function login() {
  const redirectUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`;

  const url = scalekit.getAuthorizationUrl(redirectUrl);

  console.log("ScaleKit Authorization URL:", url);

  return NextResponse.redirect(url);
}

export async function GET() {
  return login();
}

export async function POST(req: NextRequest) {
  return login();
}