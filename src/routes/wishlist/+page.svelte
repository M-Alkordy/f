<script>
    import FaHome from "../../components/icons/FaHome.svelte";
    import FaShoppingCart from "../../components/icons/FaShoppingCart.svelte";
    import emptyWishlistImage from "$lib/assets/images/emptyWishlist.webp";
    import { getLocaleString } from "$lib/locals";
    import ProductCard from "../../components/ProductCard.svelte";
    import { getWishlist } from "$lib/globalState.svelte.js";

    const { data } = $props();
</script>

<h1 class="text-lg font-bold sm:text-xl">
    {getLocaleString(data.lang, "wishlistTitle")}
</h1>

{#if getWishlist().length > 0}
    <div class="mx-auto my-4 flex flex-wrap items-center justify-start gap-1">
        {#each getWishlist() as product (product._id)}
            {#key product._id}
                <ProductCard data={product} />
            {/key}
        {/each}
    </div>
{:else}
    <div class="my-4 flex">
        <div class="mx-auto my-4 w-[95%]">
            <div
                class="flex min-h-96 flex-col items-center justify-center rounded-lg bg-[#f9f9f9] p-6 text-center"
            >
                <img
                    src={emptyWishlistImage}
                    alt="No Orders"
                    class="mb-5 max-w-72 overflow-clip"
                />
                <p
                    class="mb-1.5 text-base font-medium text-[#00000099] sm:text-lg"
                >
                    {getLocaleString(data.lang, "wishlistEmptyHeadline")}
                </p>
                <p
                    class="mb-6 text-sm font-normal text-[#00000099] sm:text-base"
                >
                    {getLocaleString(data.lang, "wishlistEmptyInstruction")}
                </p>
                <div class="flex items-center justify-center text-center">
                    <a
                        class="mx-1 flex min-w-16 cursor-pointer items-center justify-center rounded-4xl bg-[#e77f85] px-4 py-2 text-xs font-bold text-nowrap text-white uppercase transition-all sm:text-sm"
                        href="/search"
                    >
                        <span class="mx-2">
                            <FaShoppingCart />
                        </span>
                        {getLocaleString(data.lang, "wishlistEmptyShopNowLink")}
                    </a>
                    <a
                        class="mx-1 flex min-w-16 cursor-pointer items-center justify-center rounded-4xl bg-[#e77f85] px-4 py-2 text-xs font-bold text-nowrap text-white uppercase transition-all sm:text-sm"
                        href="/"
                    >
                        <span class="mx-2">
                            <FaHome />
                        </span>
                        {getLocaleString(
                            data.lang,
                            "wishlistEmptyBackToHomeLink",
                        )}
                    </a>
                </div>
            </div>
        </div>
    </div>
{/if}
