import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { listEnquiries, updateEnquiryStatus } from "@/lib/db";
import { enquiryStatuses } from "@/lib/validation";

function isAuthorized(request: NextRequest): boolean {
  const configuredToken = process.env.ADMIN_ACCESS_TOKEN;
  if (!configuredToken) {
    return false;
  }

  const authHeader = request.headers.get("authorization") || "";
  const bearerToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";
  const headerToken = request.headers.get("x-admin-token")?.trim() || "";
  const candidate = bearerToken || headerToken;

  if (!candidate) return false;

  const expectedBuf = Buffer.from(configuredToken);
  const candidateBuf = Buffer.from(candidate);
  if (expectedBuf.length !== candidateBuf.length) return false;

  return timingSafeEqual(expectedBuf, candidateBuf);
}

function escapeCsvCell(value: string | null | undefined): string {
  const raw = value ?? "";
  return `"${raw.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const enquiries = await listEnquiries(200);
    const format = request.nextUrl.searchParams.get("format");

    if (format === "csv") {
      const headers = [
        "ID",
        "Created At",
        "Status",
        "Full Name",
        "Mobile",
        "Email",
        "Service Required",
        "Entity Type",
        "Preferred Contact",
        "Requirement Summary",
        "Source Page",
      ];
      const rows = enquiries.map((e) =>
        [
          escapeCsvCell(e.id),
          escapeCsvCell(e.created_at),
          escapeCsvCell(e.status),
          escapeCsvCell(e.full_name),
          escapeCsvCell(e.mobile),
          escapeCsvCell(e.email),
          escapeCsvCell(e.service_required),
          escapeCsvCell(e.entity_type),
          escapeCsvCell(e.preferred_contact_method),
          escapeCsvCell(e.requirement_summary),
          escapeCsvCell(e.source_page),
        ].join(",")
      );

      const csv = [headers.join(","), ...rows].join("\n");
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": 'attachment; filename="ytg-enquiries.csv"',
        },
      });
    }

    return NextResponse.json({ enquiries });
  } catch (err) {
    console.error("[Admin List Enquiries Error]", {
      message: err instanceof Error ? err.message : "Unknown error",
    });
    return NextResponse.json(
      { error: "Failed to load enquiries from database." },
      { status: 500 }
    );
  }
}

const patchSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(enquiryStatuses),
});

export async function PATCH(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
    }

    const updated = await updateEnquiryStatus(parsed.data.id, parsed.data.status);
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    return NextResponse.json({ enquiry: updated });
  } catch (err) {
    console.error("[Admin Update Enquiry Error]", {
      message: err instanceof Error ? err.message : "Unknown error",
    });
    return NextResponse.json(
      { error: "Failed to update enquiry status." },
      { status: 500 }
    );
  }
}
