import { createServerClient } from "@supabase/ssr"; // import client for server-side rendering
import { cookies } from "next/headers"; // import cookies from next/headers

export async function createClient() {
    const cookieStore = await cookies(); // get cookies from the request

    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!, // get the Supabase URL from environment variables
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, // get the Supabase anon key from environment variables
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll(); // pass the cookies to the Supabase client
                },
                setAll(cookiesToSet) {
                    try {
                        cookiesToSet.forEach((cookie) => {
                            cookieStore.set(cookie.name, cookie.value, cookie.options); // set the cookies in the response
                        });
                    } catch (error) {
                        console.error(error);
                    }
                },
            },
        }
    );
}
