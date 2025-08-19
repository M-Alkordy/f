import { API_URL } from "$env/static/private";

export async function load({ fetch, cookies }) {
    const lang = cookies.get("lang") ?? "AR";

    const response = await fetch(`${API_URL}/initial?isWeb=1`, {
        headers: {
            lang,
        },
    });
    const { data } = await response.json();
    const privacyPolicyData = data.settings.find(
        (/** @type {{ type: string; }} */ i) => {
            return i.type === "warrantyPolicy";
        },
    );

    return {
        content: privacyPolicyData,
    };
}
