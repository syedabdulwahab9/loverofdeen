import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  component: AuthenticatedLayout,
});

/**
 * The sign-in check runs in the component, not in beforeLoad: a redirect thrown while this
 * browser-only route is still hydrating crashed the router ("reading 'routeId'") before it recovered.
 * This only decides what to show; the data itself is protected by the database's access rules.
 */
function AuthenticatedLayout() {
  const [state, setState] = useState<"loading" | "in" | "out">("loading");
  useEffect(() => {
    let alive = true;
    void supabase.auth.getUser().then(({ data }) => { if (alive) setState(data.user ? "in" : "out"); });
    return () => { alive = false; };
  }, []);
  if (state === "loading") {
    return <div className="flex min-h-screen items-center justify-center bg-background"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }
  if (state === "out") return <Navigate to="/auth" replace />;
  return <Outlet />;
}
