import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase/server";

export async function GET() {
  const authProbe = await supabaseAdmin.auth.admin.listUsers({
    page: 1,
    perPage: 1,
  });

  if (authProbe.error) {
    return NextResponse.json(
      {
        connected: false,
        stage: "auth",
        error: authProbe.error.message,
      },
      { status: 500 },
    );
  }

  const healthTable = process.env.SUPABASE_HEALTHCHECK_TABLE;

  if (!healthTable) {
    return NextResponse.json({
      connected: true,
      stage: "auth",
      message:
        "Supabase is connected. Set SUPABASE_HEALTHCHECK_TABLE to run an optional DB table check.",
    });
  }

  const dbProbe = await supabaseAdmin.from(healthTable).select("*", {
    count: "exact",
    head: true,
  });

  if (dbProbe.error) {
    return NextResponse.json(
      {
        connected: false,
        stage: "database",
        table: healthTable,
        error: dbProbe.error.message,
      },
      { status: 500 },
    );
  }

  return NextResponse.json({
    connected: true,
    stage: "database",
    table: healthTable,
    message: "Supabase database check passed.",
  });
}
