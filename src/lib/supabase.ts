import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl) {
  console.error("SUPABASE_URL is not set. Database operations will fail.");
}

export const supabasePublic = createClient(supabaseUrl || "", supabaseAnonKey || "");
export const supabaseAdmin = createClient(supabaseUrl || "", supabaseServiceKey || "");
