import { NextResponse } from "next/server"

export async function GET() {
  try {
    const baseUrl = process.env.VITE_API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL

    if (!baseUrl) {
      return NextResponse.json(
        { status: false, message: "API base URL is not configured" },
        { status: 500 }
      )
    }

    const candidates = [
      `${baseUrl}/category`,
      `${baseUrl}/categories`,
      `${baseUrl}/category/list`,
    ]

    for (const url of candidates) {
      const upstream = await fetch(url, {
        cache: "no-store",
        headers: {
          Accept: "application/json",
        },
      })

      if (!upstream.ok) continue

      const text = await upstream.text()
      return new NextResponse(text, {
        status: upstream.status,
        headers: {
          "content-type": upstream.headers.get("content-type") || "application/json",
        },
      })
    }

    return NextResponse.json(
      { status: false, message: "No working category endpoint found" },
      { status: 404 }
    )
  } catch {
    return NextResponse.json(
      { status: false, message: "Failed to fetch categories from backend" },
      { status: 502 }
    )
  }
}
