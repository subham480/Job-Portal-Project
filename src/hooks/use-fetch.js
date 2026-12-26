import { useSession } from "@clerk/react";
import { useState } from "react";
import { useSupabase } from "@/utils/supabase"; // adjust the path

const useFetch = (cb, options = {}) => {
  const [data, setData] = useState(undefined);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  const supabase = useSupabase();
  const { session } = useSession();

  const fn = async (...args) => {
    if (!session) return;

    setLoading(true);
    setError(null);

    try {
      const response = await cb(supabase, options, ...args);
      setData(response);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fn };
};

export default useFetch;
