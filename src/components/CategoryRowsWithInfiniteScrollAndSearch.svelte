<script>
    import "@splidejs/svelte-splide/css";
    import {
        // getContext,
        onMount,
    } from "svelte";
    import { browser } from "$app/environment";
    import HomeRows from "./HomeRows.svelte";
    // import Search from "./Search.svelte";
    import ProductCard from "./ProductCard.svelte";
    import { page } from "$app/state";

    const { data, pagination } = $props();
    // const lang = getContext("lang");
    // const dir = lang === "EN" ? "ltr" : lang === "AR" ? "rtl" : "ltr";

    /**
     * @type {any[]}
     */
    let searchData = $state([]);
    let searchPagination = $state({ current: 0, total: 1 });
    /**
     * @type {any[]}
     */
    let subData = $state([]);
    let subPagination = $state(pagination);
    let isFetching = $state(false);
    async function fetchMoreData() {
        try {
            const response = await fetch(
                subPagination.current < subPagination.total
                    ? `/categories/${page.params.id}?page=${subPagination.current + 1}`
                    : `/categories/${page.params.id}?page=${searchPagination.current + 1}&isSearch=${1}`,
            );
            const data = await response.json();

            if (subPagination.current < subPagination.total) {
                subData = [...subData, ...data.rows];
                subPagination = data.pagination;
            } else {
                searchData = [...searchData, ...data.items];
                searchPagination = data.pagination;
            }
        } catch (err) {
            console.log(err);
        }
    }

    let observeTarget = $state();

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

                    if (
                        subPagination.current >= subPagination.total &&
                        searchPagination.current >= searchPagination.total
                    ) {
                        observer.unobserve(observeTarget);
                    }
                },
                {
                    threshold: 1,
                },
            );

            if (
                subPagination.current < subPagination.total ||
                searchPagination.current < searchPagination.total
            ) {
                observer.observe(observeTarget);
            }
        }
    });
</script>

<HomeRows {data} />

<HomeRows data={subData} />

<div class="my-8">
    <div class="mx-auto flex flex-wrap items-center justify-center gap-2">
        {#each searchData as product (product)}
            <ProductCard data={product} />
        {/each}
    </div>
</div>

{#if subPagination.current < subPagination.total || searchPagination.current < searchPagination.total}
    <div bind:this={observeTarget} class="m-1 h-1 w-full"></div>
    <span
        class="mx-auto my-6 block h-16 w-16 animate-spin rounded-full border-4 border-t-[#e77f85] border-r-[#e77f85] border-b-[#e77f85] border-l-transparent"
    >
    </span>
{:else}
    <h4 class="text-center text-gray-400">•</h4>
{/if}
