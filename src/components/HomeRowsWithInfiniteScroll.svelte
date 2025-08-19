<script>
    import "@splidejs/svelte-splide/css";
    import {
        // getContext,
        onMount,
    } from "svelte";
    import { browser } from "$app/environment";
    import HomeRows from "./HomeRows.svelte";

    const { data, pagination } = $props();
    // const lang = getContext("lang");
    // const dir = lang === "EN" ? "ltr" : lang === "AR" ? "rtl" : "ltr";

    /**
     * @type {any[]}
     */
    let subData = $state([]);
    let subPagination = $state(pagination);
    let isFetching = $state(false);
    async function fetchMoreData() {
        try {
            const response = await fetch(`/?page=${subPagination.current + 1}`);
            const data = await response.json();

            subData = [...subData, ...data.rows];
            subPagination = data.pagination;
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

                    if (subPagination.current >= subPagination.total) {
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

<div class="flex flex-wrap gap-4">
    <HomeRows {data} />

    <HomeRows data={subData} />
</div>

{#if subPagination.current < subPagination.total}
    <div bind:this={observeTarget} class="m-1 h-1 w-full"></div>
    <span
        class="mx-auto my-6 block h-16 w-16 animate-spin rounded-full border-4 border-t-[#e77f85] border-r-[#e77f85] border-b-[#e77f85] border-l-transparent"
    >
    </span>
{:else}
    <h4 class="text-center text-gray-400">•</h4>
{/if}
