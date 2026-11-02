"use server";

import { createClient } from "@/lib/supabase/server";

export type ContactState = { ok: boolean; message: string } | null;


