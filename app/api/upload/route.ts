import { Buffer } from "node:buffer";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase";

const BUCKET_NAME = "uploads";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "A file must be provided." },
        { status: 400 },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const fileName = `${randomUUID()}-${file.name.replace(/\s+/g, "-")}`;

    const { error } = await supabaseAdmin.storage.from(BUCKET_NAME).upload(
      fileName,
      Buffer.from(arrayBuffer),
      {
        contentType: file.type || "application/octet-stream",
        upsert: false,
      },
    );

    if (error) {
      console.error("Supabase upload error:", error);
      return NextResponse.json(
        { error: "Failed to upload file to storage." },
        { status: 500 },
      );
    }

    const {
      data: { publicUrl },
    } = supabaseAdmin.storage.from(BUCKET_NAME).getPublicUrl(fileName);

    return NextResponse.json({ url: publicUrl });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Unexpected error while uploading file." },
      { status: 500 },
    );
  }
}

