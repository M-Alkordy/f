<script>
    import { page } from "$app/state";
    import CategoriesSection from "../../../components/CategoriesSection.svelte";
    import CategoryRowsWithInfiniteScrollAndSearch from "../../../components/CategoryRowsWithInfiniteScrollAndSearch.svelte";
    import HeroSection from "../../../components/HeroSection.svelte";
    import RecentProductsSection from "../../../components/RecentProductsSection.svelte";

    const { data } = $props();

    const mainSlider = $derived(data.categoryPage.mainSlider);
    const categories = $derived(data.categoryPage.categories);
    const recentProducts = $derived(data.categoryPage.recentProducts);
    const rows = $derived(data.categoryPage.rows);
    const pagination = $derived(data.categoryPage.pagination);
</script>

{#key page.params}
    <HeroSection data={mainSlider} />
    <div class="my-4"></div>
    {#if categories?.length > 0}
        <CategoriesSection data={categories} />
        <div class="my-4"></div>
    {/if}
    {#if recentProducts?.length > 0}
        <RecentProductsSection data={recentProducts} />
        <div class="my-4"></div>
    {/if}
    <CategoryRowsWithInfiniteScrollAndSearch data={rows} {pagination} />
{/key}
