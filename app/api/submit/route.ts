import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase";
import { SubmissionPayload } from "@/types/submissions";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as SubmissionPayload;

    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 },
      );
    }

    const { error } = await supabaseAdmin.from("submissions").insert({
      name: body.name,
      email: body.email,
      phone: body.phone ?? "",
      answers: body.answers ?? {},
      file_urls: body.files ?? [],
    });

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Failed to save form submission." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Unexpected error while submitting form." },
      { status: 500 },
    );
  }
}

