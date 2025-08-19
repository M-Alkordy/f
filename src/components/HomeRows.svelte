<script>
    import PackageCard from "./PackageCard.svelte";
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import BrandsSection from "./BrandsSection.svelte";
    import ProductSliderSection from "./ProductSliderSection.svelte";
    import OfferSliderSection from "./OfferSliderSection.svelte";
    import HeroSlider from "./HeroSlider.svelte";

    const { data } = $props();
</script>

{#each data as row, idx (idx)}
    {#if row.type === "productSlider"}
        <ProductSliderSection data={row} />
    {:else if row.type === "package"}
        {#each row.items as item, idx (idx)}
            {#if item.type === "package"}
                <PackageCard data={item.package} />
            {:else if item.type === "adv" || item.type === "ads" || item.type === "ad"}
                <div
                    class="w-full max-w-[500px] overflow-hidden rounded-4xl bg-white object-contain"
                >
                    <a
                        href={item.redirectUrl}
                        class={`h-full w-full ${item.redirectUrl ? "cursor-pointer" : "pointer-events-none cursor-default"}`}
                    >
                        <img
                            src={`${PUBLIC_IMAGES_URL}${item.image}`}
                            alt="ad"
                        />
                    </a>
                </div>
            {/if}
        {/each}
    {:else if row.type === "ads"}
        <HeroSlider list={row.items} />
    {:else if row.type === "offerSlider"}
        <OfferSliderSection data={row} />
    {:else if row.type === "brandSlider"}
        <div class="relative w-full p-2">
            {#if row.image}
                <img
                    src={`${PUBLIC_IMAGES_URL}${row.image}`}
                    alt="row background"
                    class="absolute inset-0 -z-20 h-full w-full object-cover"
                />
            {/if}
            <BrandsSection data={row} />
        </div>
    {/if}
{/each}
