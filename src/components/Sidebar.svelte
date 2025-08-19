<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import { fly } from "svelte/transition";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const { openAuthenticationFunc, changeLangFunc, logoutFunc, loading } =
        $props();

    const lang = getContext("lang");
    const token = getContext("token");
</script>

<div
    class="relative h-[100dvh] w-3xs overflow-y-auto bg-white py-2 shadow-2xl"
    transition:fly={{ x: lang === "EN" ? "-100%" : "100%" }}
>
    {#if token !== ""}
        <a
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
            href="/profile"
        >
            <span class="my-1 block">
                {getLocaleString(lang, "headerProfileLink")}
            </span>
        </a>
        <hr class="border-gray-200" />
        <a
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
            href="/cart"
        >
            <span class="my-1 block">
                {getLocaleString(lang, "headerCartLink")}
            </span>
        </a>
        <hr class="border-gray-200" />
        <a
            href="/wishlist"
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
        >
            <span class="my-1 block">
                {getLocaleString(lang, "wishlistTitle")}
            </span>
        </a>
        <hr class="border-gray-200" />
        <button
            onclick={logoutFunc}
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
        >
            <span class="my-1 block">
                {getLocaleString(lang, "headerLogoutButton")}
            </span>
        </button>
        <hr class="border-gray-200" />
        <button
            onclick={changeLangFunc}
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
        >
            <span class="my-1 block" lang={lang === "EN" ? "AR" : "EN"}>
                {getLocaleString(lang, "headerLanguageButton")}
            </span>
        </button>
    {:else}
        <button
            onclick={openAuthenticationFunc}
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
            tabindex="0"
            type="button"
        >
            <span class="my-1 block">
                {getLocaleString(lang, "authenticationSignIn")}
            </span>
        </button>
        <hr class="border-gray-200" />
        <a
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
            href="/admin/signup_seller.php"
            target="_blank"
        >
            <span class="my-1 block">
                {getLocaleString(lang, "authenticationCreateSellerAccount")}
            </span>
        </a>
        <hr class="border-gray-200" />
        <a
            href="/wishlist"
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
        >
            <span class="my-1 block">
                {getLocaleString(lang, "wishlistTitle")}
            </span>
        </a>
        <hr class="border-gray-200" />
        <button
            onclick={changeLangFunc}
            class="block w-full cursor-pointer px-4 py-2 text-start font-black transition-all hover:bg-[#bf6179] hover:px-6 hover:py-4 hover:text-white"
        >
            <span class="my-1 block" lang={lang === "EN" ? "AR" : "EN"}>
                {getLocaleString(lang, "headerLanguageButton")}
            </span>
        </button>
    {/if}

    {#if loading}
        <LoadingOverlay />
    {/if}
</div>
