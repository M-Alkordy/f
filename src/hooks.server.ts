import type { Handle } from "@sveltejs/kit";

export const handle: Handle = ({ event, resolve }) => {
    return resolve(event, {
        transformPageChunk: ({ html }) =>
            html
                .replace("%lang%", event.cookies.get("lang") ?? "AR")
                .replace(
                    "%dir%",
                    (event.cookies.get("lang") ?? "AR") === "EN"
                        ? "ltr"
                        : "rtl",
                ),
    });
};
