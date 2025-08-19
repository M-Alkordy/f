<script>
    import VendorPageContent from "../../../components/VendorPageContent.svelte";
    import empty from "$lib/assets/images/empty.png";
    // import { getLocaleString } from "$lib/locals";
    // import { getContext } from "svelte";
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import MajesticonsLocationMarkerLine from "../../../components/icons/MajesticonsLocationMarkerLine.svelte";
    import MaterialSymbolsMailOutlineRounded from "../../../components/icons/MaterialSymbolsMailOutlineRounded.svelte";
    // import IcOutlinePhone from "../../../components/icons/IcOutlinePhone.svelte";
    import IcOutlinePhoneEnabled from "../../../components/icons/IcOutlinePhoneEnabled.svelte";

    const { data } = $props();
    // const lang = getContext("lang");

    let products = $state(data.products);
    let pagination = $state(data.pagination);
    let vendor = $state(data.vendor);

    $effect(() => {
        products = data.products;
        pagination = data.pagination;
        vendor = data.vendor;
    });
</script>

{#key vendor}
    <div class="mb-4">
        <img
            src={`${PUBLIC_IMAGES_URL}${vendor.cover_image}`}
            alt="Cover"
            class="h-60 w-full object-cover"
        />

        <img
            src={`${PUBLIC_IMAGES_URL}${vendor.image}`}
            alt="Vendor"
            class="mx-auto -mt-15 h-28 w-28 rounded-full object-cover shadow-lg drop-shadow-lg sm:mx-4 sm:-mt-15"
        />
        <div
            class="flex flex-col items-center justify-between gap-4 p-4 md:flex-row"
        >
            <div class="text-center sm:text-start">
                {#if vendor.name_store}
                    <h2
                        class="text-2xl font-bold text-gray-800 capitalize dark:text-gray-200"
                    >
                        {vendor.name_store}
                    </h2>
                {/if}
                {#if vendor.name}
                    <p class="text-base text-gray-600 dark:text-gray-300">
                        {vendor.name}
                    </p>
                {/if}
                {#if vendor.address}
                    <p class="mt-2 flex items-center gap-1">
                        <strong class="text-base">
                            <MajesticonsLocationMarkerLine />
                        </strong>
                        {vendor.address}
                    </p>
                {/if}
            </div>
            <div
                class="grid grid-cols-1 gap-x-4 gap-y-2 px-4 py-2 text-sm text-gray-700 sm:grid-cols-2 dark:text-gray-300"
            >
                {#if vendor.email}
                    <p class="flex items-center gap-1">
                        <strong class="text-base">
                            <MaterialSymbolsMailOutlineRounded />
                        </strong>
                        <span dir="ltr">
                            {vendor.email}
                        </span>
                    </p>
                {/if}
                {#if vendor.phone}
                    <p class="flex items-center gap-1">
                        <strong class="text-base"
                            ><IcOutlinePhoneEnabled /></strong
                        >
                        <span dir="ltr">
                            {vendor.phone}
                        </span>
                    </p>
                {/if}
            </div>
        </div>
    </div>
{/key}

{#key products}
    {#if products?.length > 0}
        <VendorPageContent {products} {pagination} />
    {:else}
        <div class="my-6 px-4 text-sm sm:text-base">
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
