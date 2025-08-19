import { API_URL } from "$env/static/private";

export async function load({ fetch, cookies, parent, params }) {
    const token = cookies.get("token") ?? "";
    const lang = cookies.get("lang") ?? "AR";
    const countrySaleId =
        cookies.get("country_sale_id") ??
        (await parent())?.filterCountries[0]._id;

    let productDetailsData, reviewsData;

    try {
        const productDetailsResponse = await fetch(
            `${API_URL}/products/${params.id}?isWeb=1&Country_sale_id=${countrySaleId}`,
            {
                headers: {
                    lang,
                },
            },
        );
        productDetailsData = (await productDetailsResponse.json()).data;

        if (token !== "") {
            // ignore pagination cuz no average and no my previous review
            // are returned with the response
            const reviewsResponse = await fetch(
                `${API_URL}/reviews/getReviewsByProduct/${params.id}?isWeb=1&Country_sale_id=${countrySaleId}&limit=1000000`,
                {
                    headers: {
                        lang,
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            reviewsData = (await reviewsResponse.json()).data;
        }
    } catch (err) {
        console.log(err);
    }

    return {
        product: productDetailsData,
        reviewAbility: {
            can: reviewsData?.reviewAbility?.canReview ?? false,
            has: reviewsData?.reviewAbility?.hasReviewed ?? false,
        },
        reviews: reviewsData?.reviews ?? [],
        reviewsPagination: {
            total: reviewsData?.pagination?.totalPages ?? 0,
            current: reviewsData?.pagination?.currentPage ?? 0,
        },
    };
}
