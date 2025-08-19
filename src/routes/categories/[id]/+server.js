import { API_URL } from "$env/static/private";
import { sanitizeServerRowByType } from "$lib";

export async function GET({ fetch, url, cookies, params }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId = cookies.get("country_sale_id") ?? "";
    const page = url.searchParams.get("page");
    const isSearch = url.searchParams.get("isSearch");

    if (isSearch) {
        let data;

        try {
            const response = await fetch(
                `${API_URL}/products/search?isWeb=1&type=category&typeId=${params.id}&categoryId=${params.id}&Country_sale_id=${countrySaleId}&page=${page}`,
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
                items: data.products,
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

    let data;

    try {
        const response = await fetch(
            `${API_URL}/pages?isWeb=1&type=category&typeId=${params.id}&Country_sale_id=${countrySaleId}&page=${page}`,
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

    const rows = data?.page?.rows
        ?.filter(
            (/** @type {{ type: string; }} */ i) => i.type !== "main_slider",
        )
        .map(sanitizeServerRowByType);

    return new Response(
        JSON.stringify({
            rows: rows,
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
