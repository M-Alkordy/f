<script>
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";

    const { brands } = $props();
    const lang = getContext("lang");
</script>

<h2>{getLocaleString(lang, "homeDiscoverOurBrands")}</h2>
{#each brands as brand (brand?._id)}
    <div class="">
        <div class="">
            <img src={PUBLIC_IMAGES_URL + brand?.image} alt="brand" />
        </div>
        <div class="">{brand?.name}</div>
        <span>{brand?._id}</span>
    </div>
{/each}
