import { API_URL } from "$env/static/private";

export async function GET({ fetch, url, cookies }) {
    const lang = cookies.get("lang") ?? "AR";
    const token = cookies.get("token") ?? "";
    const page = url.searchParams.get("page");

    let data;

    try {
        const ordersResponse = await fetch(
            `${API_URL}/orders/getOrderByUser?isWeb=1&page=${page}`,
            {
                headers: {
                    lang,
                    Authorization: `Bearer ${token}`,
                },
            },
        );
        data = (await ordersResponse.json()).data;
    } catch (err) {
        console.log(err);
    }

    return new Response(
        JSON.stringify({
            orders: data?.orders ?? [],
            pagination: {
                total: data?.pagination?.totalPages ?? 0,
                current: data?.pagination?.currentPage ?? 0,
            },
        }),
        {
            headers: {
                "Content-Type": "application/json",
            },
        },
    );
}
