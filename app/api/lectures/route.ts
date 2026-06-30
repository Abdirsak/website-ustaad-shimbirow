import { NextResponse } from "next/server";
import { buildApiUrl } from "@/lib/api";

export async function GET() {
  try {
    const upstream = await fetch(buildApiUrl("/lectures"), {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    const text = await upstream.text();

    return new NextResponse(text, {
      status: upstream.status,
      headers: {
        "content-type":
          upstream.headers.get("content-type") || "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { status: false, message: "Failed to fetch lectures from backend" },
      { status: 502 },
    );
  }
}
