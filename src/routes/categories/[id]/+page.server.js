import { API_URL } from "$env/static/private";
import { sanitizeServerRowByType } from "$lib";

export async function load({ fetch, cookies, parent, params }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId =
        cookies.get("country_sale_id") ??
        (await parent())?.filterCountries[0]._id;

    let categoryPageData, categoriesData;

    try {
        const categoryPageResponse = await fetch(
            `${API_URL}/pages?isWeb=1&type=category&typeId=${params.id}&Country_sale_id=${countrySaleId}&page=1`,
            {
                headers: {
                    lang,
                },
            },
        );
        categoryPageData = (await categoryPageResponse.json()).data;

        const categoriesPageResponse = await fetch(
            `${API_URL}/pages/get_category_by_pages?type=category&typeId=${params.id}&Country_sale_id=${countrySaleId}`,
            {
                headers: {
                    lang,
                },
            },
        );
        categoriesData = (await categoriesPageResponse.json()).data;
    } catch (err) {
        console.log(err);
    }
    const mainSlider = categoryPageData?.page?.rows?.find(
        (/** @type {{ type: string; }} */ s) => s.type === "main_slider",
    );

    const rows = categoryPageData?.page?.rows
        ?.filter(
            (/** @type {{ type: string; }} */ i) => i.type !== "main_slider",
        )
        .map(sanitizeServerRowByType);

    return {
        categoryPage: {
            mainSlider: mainSlider?.main_slider,
            categories: categoriesData,
            recentProducts: categoryPageData?.recentProducts,
            rows: rows,
            pagination: {
                total: categoryPageData.pagination?.totalPages ?? 0,
                current: categoryPageData.pagination?.currentPage ?? 0,
            },
        },
    };
}
