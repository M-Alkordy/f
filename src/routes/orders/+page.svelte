<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import { onMount } from "svelte";
    import { browser } from "$app/environment";
    import OrderCard from "../../components/OrderCard.svelte";
    import FaHome from "../../components/icons/FaHome.svelte";
    import FaShoppingCart from "../../components/icons/FaShoppingCart.svelte";
    import emptyOrdersImage from "$lib/assets/images/emptyorders.jpg";

    const { data } = $props();
    const lang = getContext("lang");

    /** @type {any} */
    let paginatedOrders = $state([]);
    let allOrders = $derived([...(data?.orders ?? []), ...paginatedOrders]);
    let pagination = $state(data.pagination);
    let isFetching = $state(false);
    let observeTarget = $state();

    async function fetchMoreData() {
        try {
            const response = await fetch(
                `/orders?page=${pagination.current + 1}`,
            );
            const data = await response.json();

            paginatedOrders = [...paginatedOrders, ...data.orders];
            pagination = data.pagination;
        } catch (err) {
            console.log(err);
        }
    }

    onMount(() => {
        if (browser) {
            const observer = new IntersectionObserver(
                async (entries, observer) => {
                    if (entries[0].intersectionRatio < 1) {
                        return;
                    }

                    if (!isFetching) {
                        isFetching = true;
                        await fetchMoreData();
                        isFetching = false;
                    }

                    if (pagination.current >= pagination.total) {
                        observer.unobserve(observeTarget);
                    }
                },
                {
                    threshold: 1,
                },
            );

            if (pagination.current < pagination.total) {
                observer.observe(observeTarget);
            }
        }
    });
</script>

<div class="container mx-auto px-4 py-4">
    <h1 class="mb-4 text-center text-lg font-bold sm:text-start sm:text-xl">
        {getLocaleString(lang, "ordersMyOrders")}
    </h1>

    {#if allOrders.length > 0}
        <div class="space-y-4">
            {#each allOrders as order (order?.id)}
                {#key order.id}
                    <OrderCard data={order} />
                {/key}
            {/each}
        </div>

        {#if pagination.current < pagination.total}
            <div bind:this={observeTarget} class="m-1 h-1 w-full"></div>
            <div class="my-6 flex justify-center">
                <div
                    class="h-16 w-16 animate-spin rounded-full border-4 border-t-[#e77f85] border-r-[#e77f85] border-b-[#e77f85] border-l-transparent"
                ></div>
            </div>
        {:else}
            <div class="text-center text-gray-400">•</div>
        {/if}
    {:else}
        <div class="my-4 flex justify-center">
            <div
                class="flex min-h-[24rem] flex-col items-center justify-center rounded-lg bg-[#f9f9f9] p-6 text-center"
            >
                <img
                    src={emptyOrdersImage}
                    alt="No Orders"
                    class="mb-5 max-w-72 overflow-clip"
                />
                <p
                    class="mb-1.5 text-base font-medium text-[#00000099] sm:text-lg"
                >
                    {getLocaleString(lang, "ordersNoOrdersYet")}
                </p>
                <p
                    class="mb-6 text-sm font-normal text-[#00000099] sm:text-base"
                >
                    {getLocaleString(lang, "ordersStartShoppingNow")}
                </p>
                <div class="flex items-center justify-center gap-2 text-center">
                    <a
                        class="flex min-w-16 cursor-pointer items-center justify-center rounded-4xl bg-[#e77f85] px-4 py-2 text-xs font-bold text-nowrap text-white uppercase transition-all hover:bg-[#bf6179] sm:text-sm"
                        href="/search"
                    >
                        <FaShoppingCart class="mx-2" />
                        {getLocaleString(lang, "ordersShopNow")}
                    </a>
                    <a
                        class="flex min-w-16 cursor-pointer items-center justify-center rounded-4xl bg-[#e77f85] px-4 py-2 text-xs font-bold text-nowrap text-white uppercase transition-all hover:bg-[#bf6179] sm:text-sm"
                        href="/"
                    >
                        <FaHome class="mx-2" />
                        {getLocaleString(lang, "ordersBackToHome")}
                    </a>
                </div>
            </div>
        </div>
    {/if}
</div>
