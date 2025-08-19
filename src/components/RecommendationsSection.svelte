<script>
    import { Splide, SplideSlide, SplideTrack } from "@splidejs/svelte-splide";
    import "@splidejs/svelte-splide/css";
    import ProductCard from "./ProductCard.svelte";
    import { getLocaleString } from "$lib/locals";
    import { getContext, onMount } from "svelte";
    import { getShowSplideArrows } from "$lib/globalState.svelte";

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

<div class="my-4 flex items-center justify-between">
    <h3 class="my-2 text-base font-bold sm:text-lg">
        {getLocaleString(lang, "homeRecommendationsSliderTitle")}
    </h3>
</div>
{#key showArrows}
    <div class="max-w-full" bind:this={sliderRef}>
        <Splide
            options={{
                rewind: true,
                drag: data.length > 1 ? "free" : false,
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
                    {#each data as item (item)}
                        <SplideSlide>
                            <ProductCard data={item} />
                        </SplideSlide>
                    {/each}
                </SplideTrack>
            </div>
        </Splide>
    </div>
{/key}
