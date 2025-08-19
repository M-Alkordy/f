<script>
    import { PUBLIC_API_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import Fa6RegularEye from "./icons/Fa6RegularEye.svelte";
    import Fa6RegularEyeSlash from "./icons/Fa6RegularEyeSlash.svelte";
    import LoadingOverlay from "./LoadingOverlay.svelte";
    import toast from "svelte-french-toast";

    const { closeFunc } = $props();

    const lang = getContext("lang");
    const token = getContext("token");

    let loading = $state(false);
    let showPassword = $state(false);
    let newPassword = $state("");
    let confirmNewPassword = $state("");
    /**
     * @type {any[]}
     */
    let errors = $state([]);

    function toggleShowPassword() {
        showPassword = !showPassword;
    }

    /**
     * @param {{ preventDefault: () => void; }} e
     */
    async function handleChangePassword(e) {
        e?.preventDefault();

        if (token === "") {
            toast.error(getLocaleString(lang, "toastNoToken"), {
                position: "top-end",
            });
            return;
        }

        loading = true;

        if (newPassword !== confirmNewPassword) {
            errors = [
                ...errors,
                getLocaleString(lang, "passwordsNotMatchingError"),
            ];
            toast.error(errors.toString(), {
                position: "top-end",
            });
        }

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
                        password: newPassword,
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
            loading = false;
            toast.success(
                getLocaleString(lang, "toastPasswordChangedSuccessfully"),
                {
                    position: "top-end",
                },
            );
            closeFunc();
        }
    }
</script>

<div class="max-w-[400px] rounded-lg bg-white p-6 shadow-2xl">
    <h3 class="mb-4 text-center text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "profileChangePassword")}
    </h3>
    <form class="flex max-h-[80vh] flex-col gap-4 overflow-auto p-1">
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="password">
                {getLocaleString(lang, "profilePassword")}
            </label>
            <div
                class="relative cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={newPassword}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder={getLocaleString(
                        lang,
                        "profileEnterNewPassword",
                    )}
                    autocomplete="current-password"
                    required
                />
                <button
                    type="button"
                    class={`absolute ${lang === "EN" ? "right-0" : "left-0"} aspect-square h-full cursor-pointer rounded-[50%] p-3 text-[#0000008a]`}
                    onclick={toggleShowPassword}
                >
                    {#if showPassword}
                        <Fa6RegularEyeSlash />
                    {:else}
                        <Fa6RegularEye />
                    {/if}
                </button>
            </div>
            <p class=" font-normal text-red-600"></p>
        </div>
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="confirm-password">
                {getLocaleString(lang, "profileConfirmPassword")}
            </label>
            <div
                class="relative cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={confirmNewPassword}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type={showPassword ? "text" : "password"}
                    name="confirm-password"
                    id="confirm-password"
                    placeholder={getLocaleString(
                        lang,
                        "profileConfirmNewPassword",
                    )}
                    autocomplete="current-password"
                    required
                />
                <button
                    type="button"
                    class={`absolute ${lang === "EN" ? "right-0" : "left-0"} aspect-square h-full cursor-pointer rounded-[50%] p-3 text-[#0000008a]`}
                    onclick={toggleShowPassword}
                >
                    {#if showPassword}
                        <Fa6RegularEyeSlash />
                    {:else}
                        <Fa6RegularEye />
                    {/if}
                </button>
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
        <div
            class="relative mt-2 flex justify-between gap-2 text-xs sm:text-sm"
        >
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
                onclick={handleChangePassword}
            >
                {getLocaleString(lang, "profileChangePassword")}
            </button>
            {#if loading}
                <LoadingOverlay />
            {/if}
        </div>
    </form>
</div>
