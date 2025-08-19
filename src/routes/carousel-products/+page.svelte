<script>
    import { onMount } from "svelte";
    import ProductCard from "../../components/ProductCard.svelte";
    import { browser } from "$app/environment";
    import { page } from "$app/state";

    const { data } = $props();

    let products = $state(data.products);
    let pagination = $state(data.pagination);

    let isFetching = $state(false);
    async function fetchMoreData() {
        try {
            const response = await fetch(
                `/carousel-products?id=${page.url.searchParams.get("id")}&type=${page.url.searchParams.get("type")}&page=${pagination.current + 1}`,
            );
            const data = await response.json();

            products = [...products, ...data.products];
            pagination = data.pagination;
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

<div>
    <div class="mx-auto flex flex-wrap items-center justify-center gap-2">
        {#each products as product (product)}
            <ProductCard data={product} />
        {/each}
    </div>
</div>

{#if pagination.current < pagination.total}
    <div bind:this={observeTarget} class="m-1 h-1 w-full"></div>
    <span
        class="mx-auto my-6 block h-16 w-16 animate-spin rounded-full border-4 border-t-[#e77f85] border-r-[#e77f85] border-b-[#e77f85] border-l-transparent"
    >
    </span>
{:else}
    <h4 class="text-center text-gray-400">•</h4>
{/if}
