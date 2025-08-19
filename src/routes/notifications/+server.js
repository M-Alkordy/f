import { API_URL } from "$env/static/private";

// TODO: use this but need to get the total count of notifications from the
// first request in +layout.server.js so it wont change as you scroll
// also make as read is not yet implemented by the backend etc..
export async function GET({ fetch, url, cookies }) {
    const lang = cookies.get("lang") ?? "AR";
    const token = cookies.get("token") ?? "token";
    const page = url.searchParams.get("page");

    let data;

    try {
        const response = await fetch(
            `${API_URL}//notifications/user?isWeb=1&page=${page}`,
            {
                headers: {
                    lang,
                    Authorization: `Bearer ${token}`,
                },
            },
        );
        data = (await response.json()).data;
    } catch (err) {
        console.log(err);
    }

    return new Response(
        JSON.stringify({
            notifications: data?.notifications ?? [],
            pagination: {
                total: data.pagination?.totalPages ?? 0,
                current: data.pagination?.currentPage ?? 0,
            },
        }),
        {
            headers: {
                "Content-Type": "application/json",
            },
        },
    );
}
