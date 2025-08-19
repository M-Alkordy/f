import { API_URL } from "$env/static/private";
import { redirect } from "@sveltejs/kit";

export async function load({ fetch, cookies }) {
    const token = cookies.get("token") ?? "";
    const lang = cookies.get("lang") ?? "AR";

    if (token === "") {
        redirect(308, "/");
    }

    let cartData;

    try {
        const cartResponse = await fetch(`${API_URL}/user/getCart?isWeb=1`, {
            method: "POST",
            headers: {
                lang,
                Authorization: `Bearer ${token}`,
            },
        });
        cartData = (await cartResponse.json()).data;
    } catch (err) {
        console.log(err);
    }

    return {
        products: cartData?.products ?? [],
        packages: cartData?.packages ?? [],
        country: cartData?.country ?? {},
        locations: cartData?.locations ?? [],
    };
}
