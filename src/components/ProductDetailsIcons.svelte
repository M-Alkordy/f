<script>
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getShowSplideArrows } from "$lib/globalState.svelte";
    import { Splide, SplideSlide, SplideTrack } from "@splidejs/svelte-splide";
    import { getContext, onMount } from "svelte";

    const { data } = $props();
    const lang = getContext("lang");
    const dir = lang === "EN" ? "ltr" : lang === "AR" ? "rtl" : "ltr";

    let detailsToShow = $state(-1);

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

<div
    onpointerleave={() => {
        detailsToShow = -1;
    }}
    class="relative"
>
    {#key showArrows}
        <div class="max-w-full" bind:this={sliderRef}>
            <div class="mx-auto max-w-fit">
                <Splide
                    options={{
                        rewind: true,
                        drag: data?.length > 1 ? "free" : false,
                        gap: "2rem",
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
                            {#each data as icon, idx (idx)}
                                <SplideSlide>
                                    <button
                                        class="flex w-20 cursor-pointer flex-col text-center text-xs sm:text-sm"
                                        onclick={() => {
                                            detailsToShow = idx;
                                        }}
                                    >
                                        <img
                                            class="mx-auto w-16 object-contain"
                                            src={`${PUBLIC_IMAGES_URL}/${icon.image}`}
                                            alt={icon.title}
                                        />
                                        <h3>{icon.title}</h3>
                                    </button>
                                </SplideSlide>
                            {/each}
                        </SplideTrack>
                    </div>
                </Splide>
            </div>
        </div>
    {/key}
    {#if detailsToShow !== -1}
        <div
            class="absolute top-[50%] z-20 max-w-full rounded-2xl bg-white p-4 text-sm shadow-2xl sm:text-base"
        >
            {@html data[detailsToShow].description}
        </div>
    {/if}
</div>
