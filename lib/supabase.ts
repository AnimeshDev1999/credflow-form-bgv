import { createClient } from "@supabase/supabase-js";
import { requireEnv } from "@/lib/utils";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const resolvedUrl = supabaseUrl ?? requireEnv("NEXT_PUBLIC_SUPABASE_URL");
const resolvedAnonKey =
  supabaseAnonKey ?? requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY");

export const supabase = createClient(resolvedUrl, resolvedAnonKey);

const serviceRoleKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? requireEnv("SUPABASE_SERVICE_ROLE_KEY");

export const supabaseAdmin = createClient(resolvedUrl, serviceRoleKey, {
  auth: {
    persistSession: false,
    detectSessionInUrl: false,
  },
});

