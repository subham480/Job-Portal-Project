import { useMemo } from "react";
import { useSession } from "@clerk/react";
import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export function useSupabase() {
  const { session } = useSession();

  return useMemo(
    () =>
      createClient(supabaseUrl, supabaseKey, {
        accessToken: async () => (await session?.getToken()) ?? null,
      }),
    [session],
  );
}
