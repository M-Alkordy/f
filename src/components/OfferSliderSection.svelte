<script>
    import { Splide, SplideSlide, SplideTrack } from "@splidejs/svelte-splide";
    import ProductCard from "./ProductCard.svelte";
    import { getLocaleString } from "$lib/locals";
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getShowSplideArrows } from "$lib/globalState.svelte";
    import { getContext, onMount } from "svelte";

    const { data } = $props();
    const lang = getContext("lang");
    const dir = lang === "EN" ? "ltr" : lang === "AR" ? "rtl" : "ltr";

    let sliderRef = $state();
    let trackRef = $state();
    let showArrows = $state(false);
    function updateShowArrows() {
        showArrows =
            getShowSplideArrows() &&
            sliderRef?.clientWidth <= trackRef?.clientWidth;
    }
    onMount(updateShowArrows);
</script>

<svelte:window onresize={updateShowArrows} />

<div class="relative w-full overflow-hidden p-2">
    {#if data.image}
        <img
            src={`${PUBLIC_IMAGES_URL}${data.image}`}
            alt="row background"
            class="absolute inset-0 -z-20 h-full w-full object-cover"
        />
    {/if}
    <div class="my-4 flex items-center justify-between">
        <h3 class="my-2 text-base font-bold sm:text-lg">
            {data.name}
        </h3>
        <a
            href={`/carousel-products?type=offer&id=${data.id}`}
            class="rounded-md bg-linear-[to_top_left,#bf6179_5%,#e77f85_100%] px-4 py-2 text-xs text-white shadow-lg sm:text-sm"
        >
            {getLocaleString(lang, "homeRowsDisplayAll")}
        </a>
    </div>
    {#key showArrows}
        <div class="max-w-full" bind:this={sliderRef}>
            <Splide
                options={{
                    rewind: true,
                    drag: data.items.length > 1 ? "free" : false,
                    gap: "1rem",
                    padding: showArrows ? "3rem" : undefined,
                    perMove: 1,
                    perPage: 1,
                    autoHeight: true,
                    autoWidth: true,
                    pagination: false,
                    wheel: false,
                    waitForTransition: true,
                    direction: dir,
                    arrows: showArrows,
                }}
                hasTrack={false}
            >
                <div class="max-w-fit" bind:this={trackRef}>
                    <SplideTrack>
                        {#each data.items as item (item)}
                            <SplideSlide>
                                <ProductCard data={item.product} />
                            </SplideSlide>
                        {/each}
                    </SplideTrack>
                </div>
            </Splide>
        </div>
    {/key}
</div>
