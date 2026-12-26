import { supabaseUrl } from "@/utils/supabase";

// Fetch Companies
export async function getCompanies(supabase) {
  const { data, error } = await supabase.from("companies").select("*");

  if (error) {
    console.error("Error fetching Companies:", error);
    return null;
  }

  return data;
}
