<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import CartItem from "../../components/CartItem.svelte";
    import CartSummary from "../../components/CartSummary.svelte";
    import emptyCartImage from "$lib/assets/images/emptycart.png";
    import FaShoppingCart from "../../components/icons/FaShoppingCart.svelte";
    import FaHome from "../../components/icons/FaHome.svelte";
    import CartPackageItem from "../../components/CartPackageItem.svelte";

    const { data } = $props();
    const lang = getContext("lang");

    const products = $derived(data.products);
    const packages = $derived(data.packages);
    const country = $derived(data.country);
    const locations = $derived(data.locations);
</script>

<div class="container mx-auto px-4 py-8">
    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="lg:col-span-7 xl:col-span-8">
            <h1 class="mb-6 text-lg font-bold sm:text-xl">
                {getLocaleString(lang, "cartTitle")} ({products.length +
                    packages.length}
                {getLocaleString(lang, "cartItems")})
            </h1>
            <hr class="my-2 border-gray-300" />
            {#if products.length === 0 && packages.length === 0}
                <div
                    class="flex flex-col items-center justify-center rounded-lg bg-[#f9f9f9] p-8 text-center"
                >
                    <img
                        src={emptyCartImage}
                        alt="Empty Cart"
                        class="mb-6 max-w-72 overflow-clip"
                    />
                    <p
                        class="mb-2 text-base font-medium text-[#00000099] sm:text-lg"
                    >
                        {getLocaleString(lang, "cartEmpty")}
                    </p>
                    <p
                        class="mb-8 text-sm font-normal text-[#00000099] sm:text-base"
                    >
                        {getLocaleString(lang, "cartStartShopping")}
                    </p>
                    <div class="flex gap-1">
                        <a
                            href="/search?query="
                            class="flex min-w-16 cursor-pointer items-center justify-center rounded-4xl bg-[#e77f85] px-6 py-2.5 text-xs font-bold text-nowrap text-white uppercase transition-all hover:bg-[#bf6179] sm:text-sm"
                        >
                            <FaShoppingCart class="mx-2" />
                            {getLocaleString(lang, "cartShopNow")}
                        </a>
                        <a
                            href="/"
                            class="flex min-w-16 cursor-pointer items-center justify-center rounded-4xl bg-[#e77f85] px-6 py-2.5 text-xs font-bold text-nowrap text-white uppercase transition-all hover:bg-[#bf6179] sm:text-sm"
                        >
                            <FaHome class="mx-2" />
                            {getLocaleString(lang, "cartBackToHome")}
                        </a>
                    </div>
                </div>
            {:else}
                <div class="my-4">
                    {#each products as product (product)}
                        <CartItem
                            data={{ ...product, currency: country.currency }}
                        />
                    {/each}
                    {#each packages as item (item)}
                        <CartPackageItem data={item} />
                    {/each}
                </div>
            {/if}
        </div>

        <div class="lg:col-span-5 xl:col-span-4">
            <CartSummary
                data={{
                    products,
                    packages,
                    country,
                    locations,
                }}
            />
        </div>
    </div>
</div>
