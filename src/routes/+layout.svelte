<script>
    import "../app.css";
    import { onMount, setContext } from "svelte";
    import Header from "../components/Header.svelte";
    import CategoriesMenu from "../components/CategoriesMenu.svelte";
    import Footer from "../components/Footer.svelte";
    import Splash from "../components/Splash.svelte";
    import { setLocations } from "$lib/globalState.svelte";
    import { Toaster } from "svelte-french-toast";
    import { navigating } from "$app/state";

    let { children, data } = $props();
    let splash = $state(true);

    setContext("lang", data?.lang ?? "AR");
    setContext("country_sale_id", data?.selectedShoppingCountryId ?? "");
    setContext("token", data?.token ?? "");
    setContext("id", data?.id ?? "");
    onMount(() => {
        document.cookie = `lang=${data?.lang?.toUpperCase() ?? "AR"};path=/`;
        document.cookie = `country_sale_id=${data?.selectedShoppingCountryId ?? ""};path=/`;
        document.cookie = `token=${data?.token ?? ""};path=/`;
        document.cookie = `id=${data?.id ?? ""};path=/`;

        setLocations(data.locations);
    });

    setTimeout(() => {
        splash = false;
    }, 500);
</script>

<div class="isolate flex min-h-screen flex-col text-[#484F52]">
    <Header
        shoppingCountries={data.filterCountries}
        notifications={data.notifications}
        notificationsPagination={data.notificationsPagination}
        cartCount={data.cartCount}
    />
    <CategoriesMenu categories={data.categories} />
    <main class="grow-1">
        <div class="mx-auto my-4 w-[95%]">
            {@render children()}
        </div>
    </main>
    <Footer socialLinks={data.socialLinks} numbers={data.contactNumbers} />

    {#if splash || navigating.from}
        <Splash />
    {/if}
</div>

<Toaster />
