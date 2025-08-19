import { API_URL } from "$env/static/private";
import { redirect } from "@sveltejs/kit";

export async function load({ fetch, cookies }) {
    const token = cookies.get("token") ?? "";
    const lang = cookies.get("lang") ?? "AR";

    if (token === "") {
        redirect(308, "/");
    }

    let ordersData;

    try {
        const ordersResponse = await fetch(
            `${API_URL}/orders/getOrderByUser?isWeb=1`,
            {
                headers: {
                    lang,
                    Authorization: `Bearer ${token}`,
                },
            },
        );
        ordersData = (await ordersResponse.json()).data;
    } catch (err) {
        console.log(err);
    }

    return {
        orders: ordersData?.orders ?? [],
        pagination: {
            current: ordersData?.pagination?.currentPage ?? 0,
            total: ordersData?.pagination?.totalPages ?? 0,
        },
    };
}
