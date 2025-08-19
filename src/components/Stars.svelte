<script>
    import MaterialSymbolsLightStar from "./icons/MaterialSymbolsLightStar.svelte";
    import MaterialSymbolsLightStarOutline from "./icons/MaterialSymbolsLightStarOutline.svelte";

    const { filledCount } = $props();
</script>

<span class="my-2 flex">
    {#each Array(Math.floor(filledCount)) as i (i)}
        <MaterialSymbolsLightStar
            class="fill-amber-400 stroke-amber-400 text-amber-400"
        />
    {/each}
    {#each Array(5 - Math.floor(filledCount)) as i (i)}
        <MaterialSymbolsLightStarOutline
            class=" fill-gray-400 stroke-gray-400 text-gray-400"
        />
    {/each}
</span>
