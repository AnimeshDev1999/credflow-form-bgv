# Google Forms Alternative — Full Build Guide (Next.js + Supabase)

## 1. Project Overview
We will build:
1. A public form page where users submit details + upload files.
2. Backend API to upload files to Supabase and save form data.
3. Admin page to view submissions.

This entire system is free using Supabase + Vercel.

---

## 2. Folder Structure

```
project-root/
├── app/
│   ├── page.tsx
│   ├── responses/page.tsx
│   └── api/
│       ├── upload/route.ts
│       └── submit/route.ts
├── lib/
│   ├── supabase.ts
│   └── utils.ts
├── components/
│   ├── FormInput.tsx
│   ├── FileUpload.tsx
│   └── ResponseTable.tsx
├── types/submissions.ts
├── .env.local
├── package.json
└── tailwind.config.js
```

---

## 3. Supabase Setup

### Create table:

```sql
create table submissions (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  phone text,
  answers jsonb,
  file_urls text[],
  created_at timestamptz default now()
);
```

### Create storage bucket:
- Name: `uploads`
- Public: ON

---

## 4. Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=YOUR_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_KEY
```

---

## 5. Supabase Client

```ts
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
```

---

## 6. File Upload API

```ts
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) 
    return NextResponse.json({ error: "No file provided" }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const fileName = `${Date.now()}-${file.name}`;

  const { error } = await supabaseAdmin.storage
    .from("uploads")
    .upload(fileName, buffer, {
      contentType: file.type,
    });

  if (error) 
    return NextResponse.json({ error }, { status: 500 });

  const publicUrl =
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/uploads/${fileName}`;

  return NextResponse.json({ url: publicUrl });
}
```

---

## 7. Submit Form API

```ts
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json();

  const { error } = await supabaseAdmin
    .from("submissions")
    .insert({
      name: body.name,
      email: body.email,
      phone: body.phone,
      answers: body.answers,
      file_urls: body.files,
    });

  if (error) 
    return NextResponse.json({ error }, { status: 500 });

  return NextResponse.json({ success: true });
}
```

---

## 8. Public Form Page

```tsx
"use client";
import { useState } from "react";

export default function FormPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const uploadedUrls: string[] = [];

    for (const file of files) {
      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });

      const json = await res.json();
      uploadedUrls.push(json.url);
    }

    await fetch("/api/submit", {
      method: "POST",
      body: JSON.stringify({
        name: e.target.name.value,
        email: e.target.email.value,
        phone: e.target.phone.value,
        answers: {
          question1: e.target.q1.value,
          question2: e.target.q2.value,
        },
        files: uploadedUrls,
      }),
    });

    setLoading(false);
    alert("Form submitted!");
  };

  return (
    <div className="max-w-xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">User Form</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Name" className="border p-2 w-full" required />
        <input name="email" placeholder="Email" className="border p-2 w-full" required />
        <input name="phone" placeholder="Phone" className="border p-2 w-full" required />

        <textarea name="q1" placeholder="Question 1" className="border p-2 w-full" />
        <textarea name="q2" placeholder="Question 2" className="border p-2 w-full" />

        <input 
          type="file" 
          multiple 
          onChange={(e) => setFiles(Array.from(e.target.files!))}
        />

        <button 
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white p-3 w-full"
        >
          {loading ? "Uploading..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
```

---

## 9. Admin Dashboard

```tsx
import { supabaseAdmin } from "@/lib/supabase";

export default async function ResponsesPage() {
  const { data } = await supabaseAdmin
    .from("submissions")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Responses</h1>

      {data?.map((row) => (
        <div key={row.id} className="border p-4 rounded mb-4">
          <p><b>Name:</b> {row.name}</p>
          <p><b>Email:</b> {row.email}</p>
          <p><b>Phone:</b> {row.phone}</p>

          <pre className="bg-gray-100 p-2 mt-3 rounded">
            {JSON.stringify(row.answers, null, 2)}
          </pre>

          <div className="mt-2">
            <b>Files:</b>
            {row.file_urls?.map((url: string) => (
              <div key={url}>
                <a href={url} className="text-blue-600 underline" target="_blank">
                  {url}
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
```

---

## 10. Deploy on Vercel

1. Push code to GitHub
2. Import repo in Vercel
3. Add Supabase environment variables
4. Deploy

Your Google Forms alternative is ready.
