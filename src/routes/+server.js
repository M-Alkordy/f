import { API_URL } from "$env/static/private";
import { sanitizeServerRowByType } from "$lib";

export async function GET({ fetch, url, cookies }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId = cookies.get("country_sale_id") ?? "";
    const page = url.searchParams.get("page");

    let data;

    try {
        const response = await fetch(
            `${API_URL}/pages?isWeb=1&type=homePage&Country_sale_id=${countrySaleId}&page=${page}`,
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
