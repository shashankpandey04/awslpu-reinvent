import { NextResponse } from "next/server";
import { authenticatedBackendFetch, formatFastApiError } from "@/lib/api/backend";
import { setAuthCookies } from "@/lib/api/auth-cookies";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const { response, refreshedTokens } = await authenticatedBackendFetch(
      request,
      `/api/v1/tickets/${encodeURIComponent(id)}/change-tier`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const res = NextResponse.json(
        { detail: formatFastApiError(data, "Unable to process ticket tier change") },
        { status: response.status }
      );
      if (refreshedTokens) setAuthCookies(res, refreshedTokens);
      return res;
    }

    const res = NextResponse.json(data, { status: response.status });
    if (refreshedTokens) setAuthCookies(res, refreshedTokens);
    return res;
  } catch (err) {
    console.error("Ticket tier change error:", err);
    return NextResponse.json(
      { detail: "Internal server error" },
      { status: 500 }
    );
  }
}
