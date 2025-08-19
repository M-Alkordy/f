import { API_URL } from "$env/static/private";
import { sanitizeServerRowByType } from "$lib";

export async function load({ fetch, cookies, parent }) {
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId =
        cookies.get("country_sale_id") ??
        (await parent())?.filterCountries[0]._id;

    let homePageData, categoriesData;

    try {
        const homePageResponse = await fetch(
            `${API_URL}/pages?isWeb=1&type=homePage&Country_sale_id=${countrySaleId}&page=1`,
            {
                headers: {
                    lang,
                },
            },
        );
        homePageData = (await homePageResponse.json()).data;

        const categoriesPageResponse = await fetch(
            `${API_URL}/pages/get_category_by_pages?type=homePage&Country_sale_id=${countrySaleId}`,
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

    const mainSlider = homePageData?.page?.rows?.find(
        (/** @type {{ type: string; }} */ s) => s.type === "main_slider",
    );

    const rows = homePageData?.page?.rows
        ?.filter(
            (/** @type {{ type: string; }} */ i) => i.type !== "main_slider",
        )
        .map(sanitizeServerRowByType);

    return {
        home: {
            mainSlider: mainSlider.main_slider,
            categories: categoriesData,
            recentProducts: homePageData?.recentProducts,
            recommendations: homePageData?.recommendations,
            rows: rows,
            pagination: {
                total: homePageData.pagination?.totalPages ?? 0,
                current: homePageData.pagination?.currentPage ?? 0,
            },
        },
    };
}
