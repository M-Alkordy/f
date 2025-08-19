<script>
    // import { goto } from "$app/navigation";
    // import { page } from "$app/state";
    import { onMount } from "svelte";
    // import FiltersAside from "./FiltersAside.svelte";
    import ProductCard from "./ProductCard.svelte";
    import { browser } from "$app/environment";

    const { products, pagination } = $props();

    let currentProducts = $state(products);
    let currentPagination = $state(pagination);
    let isFetching = $state(false);

    async function fetchMoreData() {
        try {
            const response = await fetch(
                `?page=${currentPagination.current + 1}`,
            );
            const data = await response.json();

            currentProducts = [...currentProducts, ...data.products];
            currentPagination = data.pagination;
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

<div class="flex flex-col gap-4 lg:flex-row">
    <div
        class="mx-auto flex flex-wrap content-start items-start justify-center gap-1"
    >
        {#each currentProducts as product (product._id)}
            {#key product._id}
                <ProductCard data={product} />
            {/key}
        {/each}
    </div>
</div>

{#if currentPagination.current < currentPagination.total}
    <div bind:this={observeTarget} class="m-1 h-1 w-full"></div>
    <span
        class="mx-auto my-6 block h-16 w-16 animate-spin rounded-full border-4 border-t-[#e77f85] border-r-[#e77f85] border-b-[#e77f85] border-l-transparent"
    >
    </span>
{:else}
    <h4 class="text-center text-gray-400">•</h4>
{/if}
