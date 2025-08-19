import { API_URL } from "$env/static/private";

export async function load({ fetch, cookies, url, parent }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId =
        cookies.get("country_sale_id") ??
        (await parent())?.filterCountries[0]._id;
    const id = url.searchParams.get("id");
    const type = url.searchParams.get("type");

    let data;

    if (type === "offer") {
        try {
            const response = await fetch(
                `${API_URL}/products/getProductsByOfferId?offerId=${id}&isWeb=1&Country_sale_id=${countrySaleId}`,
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
    } else if (type === "product") {
        try {
            const response = await fetch(
                `${API_URL}/products/getProductsBySliderProductId?sliderProductId=${id}&isWeb=1&Country_sale_id=${countrySaleId}`,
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
    } else if (type === "recent") {
        try {
            const response = await fetch(
                `${API_URL}/products/getProductsLatest?categoryId=${id}&isWeb=1&country_sale_id=${countrySaleId}`,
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
    }

    return {
        products: data?.products,
        pagination: {
            total: data?.pagination?.totalPages ?? 0,
            current: data?.pagination?.currentPage ?? 0,
        },
    };
}
