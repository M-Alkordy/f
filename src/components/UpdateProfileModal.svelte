<script>
    import { PUBLIC_API_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const { closeFunc, data } = $props();

    const lang = getContext("lang");
    const token = getContext("token");

    let name = $state(data?.name);
    let phone = $state(data?.phone);
    /**
     * @type {any[]}
     */
    let errors = $state([]);
    let loading = $state(false);

    /**
     * @param {{ preventDefault: () => void; }} e
     */
    async function updateProfile(e) {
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
                `${PUBLIC_API_URL}/user/update_profile?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        name: name,
                        phone: phone,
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
            return;
        }

        loading = false;
        toast.success(
            getLocaleString(lang, "toastProfileUpdatedSuccessfully"),
            {
                position: "top-end",
            },
        );
        window.location.reload();
    }
</script>

<div class="max-w-[400px] rounded-lg bg-white p-6 shadow-2xl">
    <h3 class="mb-4 text-center text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "profileUpdateProfile")}
    </h3>
    <form class="relative flex max-h-[80vh] flex-col gap-4 overflow-auto p-1">
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="name">
                {getLocaleString(lang, "profileName")}
            </label>
            <div
                class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={name}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type="text"
                    name="name"
                    id="name"
                    placeholder={getLocaleString(lang, "profileName")}
                    autocomplete="name"
                    required
                />
            </div>
            <p class=" font-normal text-red-600"></p>
        </div>
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="phone">
                {getLocaleString(lang, "profilePhoneNumber")}
            </label>
            <div
                class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={phone}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type="tel"
                    name="phone"
                    id="phone"
                    placeholder={getLocaleString(lang, "profilePhoneNumber")}
                    autocomplete="tel"
                    required
                />
            </div>
            <p class=" font-normal text-red-600"></p>
        </div>
        {#if errors?.length > 0}
            <ul class="my-4 text-sm sm:text-base">
                {#each errors as err (err)}
                    <li class=" font-normal text-red-600">{err}</li>
                {/each}
            </ul>
        {/if}
        <div class="mt-2 flex justify-between gap-2 text-xs sm:text-sm">
            <button
                type="button"
                class="w-full cursor-pointer rounded-lg bg-gray-500 px-4 py-2 font-bold text-white hover:bg-gray-600"
                onclick={closeFunc}
            >
                {getLocaleString(lang, "profileCancel")}
            </button>
            <button
                type="submit"
                class="w-full cursor-pointer rounded-lg bg-[#e77f85] px-4 py-2 font-bold text-white hover:bg-[#e77f85ee]"
                onclick={updateProfile}
            >
                {getLocaleString(lang, "profileUpdateProfile")}
            </button>
        </div>
        {#if loading}
            <LoadingOverlay />
        {/if}
    </form>
</div>
