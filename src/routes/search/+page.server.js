import { API_URL } from "$env/static/private";

export async function load({ fetch, cookies, parent, url }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId =
        cookies.get("country_sale_id") ??
        (await parent())?.filterCountries[0]._id;
    const filters = url.searchParams.getAll("attributes");
    const query = url.searchParams.get("query");

    let data;

    try {
        const response = await fetch(
            `${API_URL}/products/search?name=${query}&isWeb=1&Country_sale_id=${countrySaleId}${filters.map((i) => `&valueIds=${i}`).join("")}`,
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

    return {
        products: data?.products ?? [],
        attributes: data?.attributes ?? [],
        pagination: {
            total: data?.pagination?.totalPages ?? 0,
            current: data?.pagination?.currentPage ?? 0,
        },
    };
}
