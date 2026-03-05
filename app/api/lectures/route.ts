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

    const upstream = await fetch(`${baseUrl}/lectures`, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    })

    const text = await upstream.text()

    return new NextResponse(text, {
      status: upstream.status,
      headers: {
        "content-type": upstream.headers.get("content-type") || "application/json",
      },
    })
  } catch {
    return NextResponse.json(
      { status: false, message: "Failed to fetch lectures from backend" },
      { status: 502 }
    )
  }
}
