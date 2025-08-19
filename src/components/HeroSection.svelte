<script>
    import HeroSlider from "./HeroSlider.svelte";

    const { data } = $props();

    let firstSlider = data?.find(
        (/** @type {{ type_main_slider: string; }} */ s) =>
            s?.type_main_slider === "1",
    ) ?? { list: [] };
    let secondSlider = data?.find(
        (/** @type {{ type_main_slider: string; }} */ s) =>
            s?.type_main_slider === "2",
    ) ?? { list: [] };
    let thirdSlider = data?.find(
        (/** @type {{ type_main_slider: string; }} */ s) =>
            s?.type_main_slider === "3",
    ) ?? { list: [] };
</script>

<div class="flex flex-col">
    {#if firstSlider.list?.length > 0}
        <div class="overflow-hidden">
            <HeroSlider list={firstSlider.list} top={true} />
        </div>
    {/if}

    <div
        class={`grid-flow-col ${secondSlider.list?.length > 0 && thirdSlider.list?.length > 0 ? "grid-cols-2" : "grid-cols-1"} md:grid`}
    >
        {#if secondSlider.list?.length > 0}
            <HeroSlider list={secondSlider.list} />
        {/if}
        {#if thirdSlider.list?.length > 0}
            <HeroSlider list={thirdSlider.list} />
        {/if}
    </div>
</div>
