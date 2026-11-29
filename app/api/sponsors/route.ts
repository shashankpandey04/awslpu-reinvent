import { NextResponse } from "next/server"
import { backendFetch, backendJson } from "@/lib/api/backend"

export async function GET() {
  try {
    const response = await backendFetch("/api/v1/sponsors/?include_inactive=false")
    if (response.ok) {
      const data = await backendJson(response)
      if (Array.isArray(data)) {
        return NextResponse.json(data, {
          headers: {
            "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300"
          }
        })
      }
    }
    return NextResponse.json([])
  } catch {
    return NextResponse.json([])
  }
}
