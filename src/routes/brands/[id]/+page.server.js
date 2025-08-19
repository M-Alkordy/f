import { API_URL } from "$env/static/private";

export async function load({ fetch, cookies, parent, params /*, url*/ }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId =
        cookies.get("country_sale_id") ??
        (await parent())?.filterCountries[0]._id;

    let data;

    try {
        const response = await fetch(
            `${API_URL}/products/search?brandId=${params.id}&isWeb=1&Country_sale_id=${countrySaleId}`,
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
        products: data?.products,
        pagination: {
            total: data?.pagination?.totalPages ?? 0,
            current: data?.pagination?.currentPage ?? 0,
        },
    };
}
