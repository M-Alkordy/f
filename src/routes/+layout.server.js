import { API_URL } from "$env/static/private";

export async function load({ cookies, fetch }) {
    const lang = cookies.get("lang") ?? "AR";
    const token = cookies.get("token") ?? "";

    let data, notificationsData, cartData, profileData;
    try {
        let response = await fetch(`${API_URL}/initial?isWeb=1`, {
            headers: {
                lang,
            },
        });
        data = (await response.json()).data;

        if (token !== "") {
            let notificationsResponse = await fetch(
                `${API_URL}/notifications/user?isWeb=1`,
                {
                    headers: {
                        lang,
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            notificationsData = (await notificationsResponse.json()).data;

            let cartResponse = await fetch(`${API_URL}/user/getCart?isWeb=1`, {
                method: "POST",
                headers: {
                    lang,
                    Authorization: `Bearer ${token}`,
                },
            });
            cartData = (await cartResponse.json()).data;

            const profileResponse = await fetch(
                `${API_URL}/user/Account?isWeb=1`,
                {
                    headers: {
                        lang,
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            profileData = (await profileResponse.json()).data;
        }
    } catch (err) {
        console.log(err);
    }

    return {
        lang,
        cartCount: cartData?.products?.length + cartData?.packages?.length,
        locations: profileData?.locations ?? [],
        notifications: notificationsData?.notifications ?? [],
        notificationsPagination: {
            current: notificationsData?.pagination?.currentPage ?? 0,
            total: notificationsData?.pagination?.totalPages ?? 0,
        },
        selectedShoppingCountryId:
            cookies.get("country_sale_id") ?? data?.filterCountries[0]._id,
        token: cookies.get("token") ?? "",
        id: cookies.get("id") ?? "",
        categories: data?.categories ?? [],
        filterCountries: data?.filterCountries ?? [],
        brands: data?.Brands ?? [],
        socialLinks:
            data?.settings?.find(
                (/** @type {{ type: string; }} */ i) =>
                    i.type === "social_media",
            ).social_media ?? [],
        contactNumbers:
            data?.settings?.find(
                (/** @type {{ type: string; }} */ i) =>
                    i.type === "our_numbers",
            ).numbers ?? [],
    };
}
