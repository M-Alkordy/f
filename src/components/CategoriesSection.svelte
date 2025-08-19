<script>
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getShowSplideArrows } from "$lib/globalState.svelte";
    import { Splide, SplideSlide, SplideTrack } from "@splidejs/svelte-splide";
    import "@splidejs/svelte-splide/css";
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

{#key showArrows}
    <div class="max-w-full" bind:this={sliderRef}>
        <Splide
            options={{
                rewind: true,
                drag: data?.length > 1 ? "free" : false,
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
            class="mx-auto w-fit max-w-full"
            hasTrack={false}
        >
            <div class="max-w-fit" bind:this={trackRef}>
                <SplideTrack>
                    {#each data as item (item._id)}
                        <SplideSlide>
                            <a
                                href={`/categories/${item._id}`}
                                title={item.name}
                                class="flex flex-col gap-2 p-2"
                            >
                                <img
                                    class="h-24 w-24 rounded-full border-2 border-[#e77f85] object-cover"
                                    src={`${PUBLIC_IMAGES_URL}${item.image}`}
                                    alt={item.name}
                                />
                                <p
                                    class="w-24 text-center text-xs text-gray-600 sm:text-sm"
                                >
                                    {item.name}
                                </p>
                            </a>
                        </SplideSlide>
                    {/each}
                </SplideTrack>
            </div>
        </Splide>
    </div>
{/key}
