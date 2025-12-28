import { redirect } from "@sveltejs/kit";
import { authClient } from "$lib/client";

export async function handle({ event, resolve }) {
    const { data: session } = await authClient.getSession({
        fetchOptions: {
            headers: {
                cookie: event.request.headers.get("cookie") || ""
            }
        }
    });

    event.locals.user = session?.user ?? null;
    event.locals.session = session?.session ?? null;

    if (event.url.pathname.startsWith("/signup") && event.locals.user) {
        throw redirect(302, "/");
    }
    if (event.url.pathname.startsWith("/login") && event.locals.user) {
        throw redirect(302, "/");
    }

    return resolve(event);
}
