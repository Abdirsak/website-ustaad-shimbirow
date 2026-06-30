import { NextResponse } from "next/server";
import { API_BASE_URL, buildApiUrl } from "@/lib/api";

export async function GET() {
  try {
    if (!API_BASE_URL) {
      return NextResponse.json(
        { status: false, message: "API base URL is not configured" },
        { status: 500 },
      );
    }

    const candidates = [
      buildApiUrl("/category"),
      buildApiUrl("/categories"),
      buildApiUrl("/category/list"),
    ];

    for (const url of candidates) {
      const upstream = await fetch(url, {
        cache: "no-store",
        headers: {
          Accept: "application/json",
        },
      });

      if (!upstream.ok) continue;

      const text = await upstream.text();
      return new NextResponse(text, {
        status: upstream.status,
        headers: {
          "content-type":
            upstream.headers.get("content-type") || "application/json",
        },
      });
    }

    return NextResponse.json(
      { status: false, message: "No working category endpoint found" },
      { status: 404 },
    );
  } catch {
    return NextResponse.json(
      { status: false, message: "Failed to fetch categories from backend" },
      { status: 502 },
    );
  }
}
