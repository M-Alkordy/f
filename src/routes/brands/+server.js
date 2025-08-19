import { API_URL } from "$env/static/private";

export async function GET({ fetch, cookies, url }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId = cookies.get("country_sale_id") ?? "";
    const id = url.searchParams.get("id");
    const page = url.searchParams.get("page");

    let data;

    try {
        const response = await fetch(
            `${API_URL}/products/search?brandId=${id}&isWeb=1&Country_sale_id=${countrySaleId}&page=${page}`,
            {
                headers: {
                    lang,
                },
            },
        );
        data = (await response.json()).data;
    } catch (err) {
        console.log(err);
    }

    return new Response(
        JSON.stringify({
            products: data?.products,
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
