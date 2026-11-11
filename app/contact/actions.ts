"use server";

import { createClient } from "@/lib/supabase/server";
import type { ContactState } from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, key: string) {
    const v = formData.get(key);
        return typeof v === "string" ? v.trim() : "";
}

export async function sendMessage(
    _prev: ContactState,
    formData: FormData,
): Promise<ContactState> {
    if (field(formData, "honeypot") !== "") {
        return { ok: true, message: "Thanks, your message has been sent." };
    }

const startedAt = Number(field(formData, "startedAt"));
    if (!Number.isFinite(startedAt) || Date.now() - startedAt < 3000) {
        return { ok: true, message: "That was too fast, please try again." };
    }

    const name = field(formData, "name");
    const email = field(formData, "email");
    const message = field(formData, "message");

    if (name.length < 2 || name.length > 100) {
        return { ok: false, message: "Name must be between 2 and 100 characters." };
    }

    if (email.length < 5 || email.length > 100 || !EMAIL_RE.test(email)) {
        return { ok: false, message: "Please enter a valid email address." };
    }

    if (message.length < 10 || message.length > 1000) {
        return { ok: false, message: "Message must be between 10 and 1000 characters." };
    }

    const supabase = await createClient();
    const { error } = await supabase.from("contact_messages").insert({
        name,
        email,
        message,
    });

    if (error) {
        console.error("Error saving contact message:", error);
            return {
                ok: false,
                message: "An error occurred while sending your message. Please try again later.",
        };
    }

    return { ok: true, message: "Thanks, your message has been sent." };
}
