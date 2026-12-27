import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client, using the service role key — this key
 * bypasses Row Level Security, so it must NEVER be prefixed with
 * NEXT_PUBLIC_ and must never be sent to the browser. It's only ever
 * imported from API routes and Server Components, never from a "use
 * client" file.
 *
 * All reads and writes go through our own API routes (which enforce the
 * admin-cookie check for anything that mutates data), rather than the
 * browser talking to Supabase directly — so this single server-side key
 * is all the access Supabase needs to grant.
 */
let client: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function getSupabase(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase isn't configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local — see the README."
    );
  }
  if (!client) {
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
