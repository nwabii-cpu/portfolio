"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignOutButton() {
    const router = useRouter();

async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();  
    }

return (
    <button
        type="button"
        onClick={handleSignOut}
        className="text-sm text-white/80 transition-colors hover:text-brand hover:underline"
        >
        Sign out
    </button>
    );
}