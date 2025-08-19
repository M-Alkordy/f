<script>
    import { PUBLIC_API_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const { closeFunc } = $props();

    const lang = getContext("lang");
    const token = getContext("token");

    /**
     * @type {any[]}
     */
    let errors = $state([]);
    let loading = $state(false);

    /**
     * @param {{ preventDefault: () => void; }} e
     */
    async function updateToInfluencer(e) {
        e?.preventDefault();

        if (token === "") {
            toast.error(getLocaleString(lang, "toastNoToken"), {
                position: "top-end",
            });
            return;
        }

        loading = true;
        let data;

        try {
            const response = await fetch(
                `${PUBLIC_API_URL}/user/updateToInfluencer?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({}),
                },
            );
            data = await response.json();
        } catch (/** @type {any} */ err) {
            loading = false;
            toast.error(err.toString(), {
                position: "top-end",
            });
        }

        if (!data?.success) {
            errors = [data?.message, ...(data?.errors ?? [])];
            loading = false;
            toast.error(errors.toString(), {
                position: "top-end",
            });
            return;
        } else {
            loading = false;
            toast.success(
                getLocaleString(lang, "toastUpdatedToInfluencerSuccessfully"),
                {
                    position: "top-end",
                },
            );
            window.location.reload();
        }
    }
</script>

<div class="relative rounded-lg bg-white p-6 shadow-2xl">
    <h3 class="mb-4 text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "profileAreYouSureUpdateToInfluencer")}
    </h3>
    <p class="mb-4 text-sm sm:text-base">
        {getLocaleString(lang, "profileAreYouSureUpdateToInfluencerMessage")}
    </p>
    {#if errors?.length > 0}
        <ul class="my-4 text-sm sm:text-base">
            {#each errors as err (err)}
                <li class=" font-normal text-red-600">{err}</li>
            {/each}
        </ul>
    {/if}
    <div class="flex justify-end gap-4 text-xs sm:text-sm">
        <button
            class="cursor-pointer rounded-lg bg-gray-200 px-4 py-2 font-bold hover:bg-gray-300"
            onclick={closeFunc}
        >
            {getLocaleString(lang, "profileCancel")}
        </button>
        <button
            class="cursor-pointer rounded-lg bg-green-600 px-4 py-2 font-bold text-white hover:bg-green-700"
            onclick={updateToInfluencer}
        >
            {getLocaleString(lang, "profileUpdateToInfluencer")}
        </button>
    </div>
    {#if loading}
        <LoadingOverlay />
    {/if}
</div>
