import { API_URL } from "$env/static/private";
import { redirect } from "@sveltejs/kit";

export async function load({ fetch, cookies }) {
    const token = cookies.get("token") ?? "";
    const lang = cookies.get("lang") ?? "AR";

    if (token === "") {
        redirect(308, "/");
    }

    let profileData /**, ordersData*/;

    try {
        const profileResponse = await fetch(`${API_URL}/user/Account?isWeb=1`, {
            headers: {
                lang,
                Authorization: `Bearer ${token}`,
            },
        });
        profileData = (await profileResponse.json()).data;
    } catch (err) {
        console.log(err);
    }

    return {
        profile: profileData,
    };
}
