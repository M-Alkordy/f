<script>
    import { PUBLIC_API_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const lang = getContext("lang");
    const token = getContext("token");

    const { countries, closeFunc } = $props();

    const shoppingCountryId = getContext("country_sale_id");
    let selectedCountryId = $state(shoppingCountryId);
    let loading = $state(false);

    async function changeShoppingCountry() {
        document.cookie = `country_sale_id=${selectedCountryId};path=/`;

        loading = true;

        if (token === "") {
            try {
                await fetch(`${PUBLIC_API_URL}/user/update_profile?isWeb=1`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        Country_sale_id: selectedCountryId,
                    }),
                });
            } catch (/** @type {any} */ err) {
                loading = false;
                toast.error(err.toString(), {
                    position: "top-end",
                });
            }
        }

        loading = false;
        toast.success(
            getLocaleString(lang, "toastShoppingCountryChangedSuccessfully"),
            {
                position: "top-end",
            },
        );
        window.location.reload();
    }
</script>

<div
    class="relative m-8 flex max-h-[90%] max-w-[400px] min-w-[200px] flex-col overflow-y-auto rounded-2xl bg-white p-5 text-black shadow-2xl transition-all"
>
    <div class="flex flex-col justify-between">
        <p
            class="m-0 px-6 py-4 text-center text-sm font-bold text-balance text-[#e77f85] sm:text-base"
        >
            {getLocaleString(lang, "shoppingCountryHeadline")}
        </p>
        <select
            name="shopping-country"
            id="shopping-country"
            class="mb-4 rounded-md border border-[#dddb] px-4 py-1 text-sm outline-none sm:text-base"
            bind:value={selectedCountryId}
        >
            {#each countries as country (country?._id)}
                <option
                    value={country._id}
                    selected={country._id === selectedCountryId}
                >
                    {country.name}
                </option>
            {/each}
        </select>
        <div class="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <button
                class="relative mt-2.5 inline-flex w-full min-w-16 cursor-pointer items-center justify-center rounded-lg bg-[#a9a9a9] px-4 py-1.5 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg"
                onclick={closeFunc}
            >
                {getLocaleString(lang, "shoppingCountryCancelButton")}
            </button>
            <button
                class="relative mt-2.5 inline-flex w-full min-w-16 cursor-pointer items-center justify-center rounded-lg bg-[#e77f85] px-4 py-1.5 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg"
                onclick={changeShoppingCountry}
            >
                {getLocaleString(lang, "shoppingCountryApplyButton")}
            </button>
        </div>
    </div>
    {#if loading}
        <LoadingOverlay />
    {/if}
</div>
