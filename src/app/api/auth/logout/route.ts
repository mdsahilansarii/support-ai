import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {
const cookiesStore =await cookies();
cookiesStore.delete("access_token");
return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}`);
}