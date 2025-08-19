<script>
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import seller from "$lib/assets/images/seller.png";
    import time from "$lib/assets/images/time.png";
    import delivery from "$lib/assets/images/delivery.png";
    import { getContext } from "svelte";
    import { getLocaleString } from "$lib/locals";

    const { icons, deliveryTime, deliveryTimeUnit } = $props();
    const lang = getContext("lang");
</script>

<div class="flex w-full flex-col gap-4 border border-[#e77f85]">
    <div class="bg-[#e5e2e2] px-4 py-4 text-center">
        <h4 class="text-sm font-bold sm:text-base">
            {getLocaleString(lang, "productDetailsAvailableInStock")}
        </h4>
    </div>
    <div class="flex flex-col gap-2 p-4 text-xs sm:text-sm">
        {#each icons as icon (icon)}
            <div class="mb-1">
                <p class="flex w-full items-center gap-2">
                    <img
                        class="aspect-square w-6 object-contain"
                        src={`${PUBLIC_IMAGES_URL}/${icon.image}`}
                        alt={icon.title}
                    />
                    <span class="relative flex grow gap-2 text-sm sm:text-base">
                        {icon.title}
                        <span
                            class="peer flex h-5 w-5 cursor-help items-center justify-center rounded-full border-2 border-gray-400 font-semibold text-[#e77f85] transition-all"
                        >
                            !
                        </span>
                        <span
                            class="absolute top-full z-30 hidden rounded-lg bg-white px-4 py-2 font-normal text-black shadow-2xl peer-hover:block peer-active:block"
                        >
                            {@html icon.description}
                        </span>
                    </span>
                </p>
            </div>
        {/each}
        <div class="mb-1">
            <p class="flex items-center gap-3 text-sm sm:text-base">
                <img
                    class="aspect-square w-6 object-contain"
                    src={seller}
                    alt="Seller"
                />
                <span class="">
                    {getLocaleString(lang, "productDetailsSoldVia")}
                    <span class="font-extrabold text-[#e77f85]">Tikmool</span>
                </span>
            </p>
        </div>
        <div class="mb-1">
            <p class="flex items-center gap-3 text-sm sm:text-base">
                <img
                    class="aspect-square w-6 object-contain"
                    src={delivery}
                    alt="Delivery"
                />
                <span class="">
                    {getLocaleString(lang, "productDetailsDeliveryBy")}
                    <span class="font-extrabold text-[#e77f85]">Tikmool</span>
                </span>
            </p>
        </div>
        {#if deliveryTime || deliveryTimeUnit}
            <div class="mb-1">
                <p class="flex items-center gap-3 text-sm sm:text-base">
                    <img
                        class="aspect-square w-6 object-contain"
                        src={time}
                        alt="Time"
                    />
                    <span class="">
                        {getLocaleString(lang, "productDetailsDeliveryWithin")}
                        <span class="font-extrabold text-black">
                            {deliveryTime + " " + deliveryTimeUnit}
                        </span>
                    </span>
                </p>
            </div>
        {/if}
    </div>
</div>
