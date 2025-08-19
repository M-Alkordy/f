import { API_URL } from "$env/static/private";

export async function GET({ fetch, url, cookies }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId = cookies.get("country_sale_id") ?? "";
    const query = url.searchParams.get("query");
    const type = url.searchParams.get("type");
    const page = url.searchParams.get("page");
    const attributes = url.searchParams.getAll("attributes");

    let data;

    if (type === "suggestions") {
        try {
            const response = await fetch(
                `${API_URL}/products/search?name=${query}&isWeb=1&Country_sale_id=${countrySaleId}`,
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

        return new Response(JSON.stringify(data?.products?.slice(0, 5) ?? []), {
            headers: {
                "Content-Type": "application/json",
            },
        });
    } else if (type === "pagination") {
        try {
            const response = await fetch(
                `${API_URL}/products/search?name=${query}${attributes.map((i) => `&valueIds=${i}`).join("")}&isWeb=1&Country_sale_id=${countrySaleId}&page=${page}`,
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
                products: data.products,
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
}
