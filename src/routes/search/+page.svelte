<script>
    import SearchPageContent from "../../components/SearchPageContent.svelte";
    import empty from "$lib/assets/images/empty.png";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";

    const { data } = $props();
    const lang = getContext("lang");

    let products = $state(data.products);
    let pagination = $state(data.pagination);
    let attributes = $state(data.attributes);

    $effect(() => {
        products = data.products;
        pagination = data.pagination;
        attributes = data.attributes;
    });
</script>

{#key products}
    {#if products?.length > 0}
        <SearchPageContent {products} {attributes} {pagination} />
    {:else}
        <div class="my-6 px-4 text-sm sm:text-base">
            <h6 class="font-bold text-[#e77f85]">
                {getLocaleString(lang, "searchNoResultsFound")}
            </h6>
            <h6 class="font-bold text-[#e77f85]">
                {getLocaleString(lang, "searchNoResultsFoundTips")}
            </h6>
            <h6 class="font-bold text-[#e77f85]">
                {getLocaleString(lang, "searchNoResultsFoundSuggestion")}
            </h6>
            <div class="flex justify-center">
                <img
                    src={empty}
                    alt="Empty"
                    class="w-[300px] max-w-[70%] rotate-45"
                />
            </div>
        </div>
    {/if}
{/key}
