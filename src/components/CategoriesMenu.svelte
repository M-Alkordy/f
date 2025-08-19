<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext, onMount } from "svelte";
    import LsiconTriangleDownFilled from "./icons/LsiconTriangleDownFilled.svelte";
    // import SubCategoriesItem from "./SubCategoriesItem.svelte";
    import SubAllCategoriesItem from "./SubAllCategoriesItem.svelte";
    import { fade } from "svelte/transition";
    import { Splide, SplideSlide, SplideTrack } from "@splidejs/svelte-splide";
    import "@splidejs/svelte-splide/css";
    import { getShowSplideArrows } from "$lib/globalState.svelte";

    const { categories } = $props();
    const lang = getContext("lang");
    const dir = lang === "EN" ? "ltr" : lang === "AR" ? "rtl" : "ltr";

    let allCategories = $state(false);

    // let currentSubId = $state("");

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

{#key showArrows}
    <nav class="relative flex w-full">
        <div
            onpointerleave={() => {
                allCategories = false;
            }}
        >
            <button
                class="hidden cursor-pointer items-center justify-between rounded bg-linear-[90deg,#bf6179,#e77f85] px-10 py-2 text-center font-extrabold text-nowrap text-white uppercase xl:flex"
                onclick={() => {
                    allCategories = true;
                }}
            >
                {getLocaleString(lang, "categoriesMenuAllCategories")}
                <span class="m-1"><LsiconTriangleDownFilled /></span>
            </button>

            {#if allCategories}
                <div
                    class="absolute start-1 top-8 z-20 h-fit max-h-[70dvh] w-3xs overflow-y-auto rounded-lg bg-white px-2 py-2 shadow-2xl"
                    transition:fade
                >
                    <ul>
                        {#each categories as category (category?._id)}
                            <SubAllCategoriesItem {category} bold={true} />
                        {/each}
                    </ul>
                </div>
            {/if}
        </div>
        <div
            bind:this={sliderRef}
            class="relative h-8 max-w-full basis-full py-1 select-none xl:max-w-[83.33333%] xl:basis-[83.33333%]"
            onpointerleave={() => {
                // currentSubId = "";
            }}
        >
            <Splide
                options={{
                    gap: "1rem",
                    arrows: showArrows,
                    drag: "free",
                    padding: showArrows ? "3rem" : "1rem",
                    type: "slide",
                    perMove: 1,
                    perPage: 1,
                    autoHeight: true,
                    autoWidth: true,
                    pagination: false,
                    wheel: true,
                    waitForTransition: true,
                    direction: dir,
                }}
                hasTrack={false}
            >
                <div class="max-w-fit" bind:this={trackRef}>
                    <SplideTrack>
                        {#each categories as category (category?._id)}
                            <SplideSlide>
                                <a
                                    onpointerover={() => {
                                        // currentSubId = category._id;
                                    }}
                                    href={`/categories/${category._id}`}
                                    class="w-fit p-1 text-sm font-bold text-nowrap transition-all hover:tracking-wide hover:text-[#e77f85] sm:text-base"
                                >
                                    {category.name}
                                </a>
                            </SplideSlide>
                        {/each}
                    </SplideTrack>
                </div>
            </Splide>
            <!-- {#if currentSubId !== "" && categories.find((/** @type {{ _id: string; }} */ i) => i._id === currentSubId).children?.length > 0}
                <ul
                    class="absolute start-0 end-0 z-20 hidden min-h-[3rem] w-full content-start gap-2 overflow-x-auto rounded-md bg-white px-4 py-2 text-sm shadow-2xl sm:flex"
                >
                    {#each categories.find((/** @type {{ _id: string; }} */ i) => i._id === currentSubId).children as child}
                        <SubCategoriesItem category={child} />
                    {/each}
                </ul>
            {/if} -->
        </div>
    </nav>
{/key}
