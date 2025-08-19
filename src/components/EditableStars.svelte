<script>
    import MaterialSymbolsLightStar from "./icons/MaterialSymbolsLightStar.svelte";
    import MaterialSymbolsLightStarOutline from "./icons/MaterialSymbolsLightStarOutline.svelte";

    const { filledCount, updateFunc } = $props();
    let currentHovered = $state(0);
</script>

<span
    class="my-2 flex cursor-pointer"
    onpointerleave={() => {
        currentHovered = 0;
    }}
>
    {#each Array(5) as _, idx (idx)}
        {#if (currentHovered > 0 && idx + 1 <= currentHovered) || (currentHovered === 0 && idx + 1 <= filledCount)}
            <MaterialSymbolsLightStar
                onclick={() => {
                    updateFunc(idx + 1);
                }}
                onpointerover={() => {
                    currentHovered = idx + 1;
                }}
                class="fill-purple-600 stroke-purple-600 text-purple-600"
            />
        {:else}
            <MaterialSymbolsLightStarOutline
                onclick={() => {
                    updateFunc(idx + 1);
                }}
                onpointerover={() => {
                    currentHovered = idx + 1;
                }}
                class="fill-gray-400 stroke-gray-400 text-gray-400"
            />
        {/if}
    {/each}
</span>
