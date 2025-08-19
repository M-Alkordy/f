<script>
    import HeroSection from "../components/HeroSection.svelte";
    import CategoriesSection from "../components/CategoriesSection.svelte";
    import RecentProductsSection from "../components/RecentProductsSection.svelte";
    import HomeRowsWithInfiniteScroll from "../components/HomeRowsWithInfiniteScroll.svelte";
    import RecommendationsSection from "../components/RecommendationsSection.svelte";

    const { data } = $props();

    const mainSlider = $derived(data.home.mainSlider);
    const categories = $derived(data.home.categories);
    const recentProducts = $derived(data.home.recentProducts);
    const recommendations = $derived(data.home.recommendations);
    const rows = $derived(data.home.rows);
    const pagination = $derived(data.home.pagination);
</script>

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
{#if recommendations?.length > 0}
    <RecommendationsSection data={recommendations} />
    <div class="my-4"></div>
{/if}
<HomeRowsWithInfiniteScroll data={rows} {pagination} />
