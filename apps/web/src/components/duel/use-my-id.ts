"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

/** Oturumdaki kullanıcının kimliği (= uygulama kullanıcı id'si); maçta "ben" satırını bulmak için. */
export function useMyId(): string | null {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    const supabase = supabaseBrowser();
    void supabase.auth.getSession().then(({ data }) => {
      if (active) setId(data.session?.user.id ?? null);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, session) =>
      setId(session?.user.id ?? null),
    );
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);
  return id;
}
