<script>
    import { invalidateAll } from "$app/navigation";
    import { PUBLIC_API_URL } from "$env/static/public";
    import {
        getSelectedLocationId,
        setLocations,
        setSelectedLocationId,
    } from "$lib/globalState.svelte";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const { closeFunc, data } = $props();

    const lang = getContext("lang");
    const token = getContext("token");

    let id = $state(data._id);
    /**
     * @type {any[]}
     */
    let errors = $state([]);
    let loading = $state(false);

    /**
     * @param {{ preventDefault: () => void; }} e
     */
    async function handleDeleteAddress(e) {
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
                `${PUBLIC_API_URL}/user/deleteLocation?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        locationId: id,
                    }),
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
        } else {
            setLocations(data?.data?.locations);
            if (id === getSelectedLocationId()) {
                setSelectedLocationId("");
            }
            await invalidateAll();
            loading = false;
            toast.success(
                getLocaleString(lang, "toastAddressDeletedSuccessfully"),
                {
                    position: "top-end",
                },
            );
            closeFunc();
        }
    }
</script>

<div class="relative rounded-lg bg-white p-6 shadow-2xl">
    <h3 class="mb-4 text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "profileConfirmDeletion")}
    </h3>
    <p class="mb-4 text-sm sm:text-base">
        {getLocaleString(lang, "profileConfirmDeletionMessage")}
    </p>
    <div class="flex justify-end gap-4 text-xs sm:text-sm">
        <button
            class="cursor-pointer rounded-lg bg-gray-200 px-4 py-2 font-bold hover:bg-gray-300"
            onclick={closeFunc}
        >
            {getLocaleString(lang, "profileCancel")}
        </button>
        <button
            class="cursor-pointer rounded-lg bg-red-600 px-4 py-2 font-bold text-white hover:bg-red-700"
            onclick={handleDeleteAddress}
        >
            {getLocaleString(lang, "profileDelete")}
        </button>
    </div>
    {#if loading}
        <LoadingOverlay />
    {/if}
</div>
