import { ResponseTable } from "@/components/ResponseTable";
import { supabaseAdmin } from "@/lib/supabase";
import { SubmissionRecord } from "@/types/submissions";

export const revalidate = 0;
export const dynamic = "force-dynamic";

export default async function ResponsesPage() {
  const { data, error } = await supabaseAdmin
    .from("submissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to load submissions:", error);
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl space-y-6 bg-slate-50 p-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Form Responses Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Every submission collected from the public form appears below in real
          time thanks to dynamic rendering.
        </p>
      </div>

      <ResponseTable submissions={(data as SubmissionRecord[]) ?? []} />
    </main>
  );
}

