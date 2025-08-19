<script>
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import ModalContainer from "./ModalContainer.svelte";
    import CharmCircleCross from "./icons/CharmCircleCross.svelte";

    const { data } = $props();

    const lang = getContext("lang");

    const name = data.name;
    const price = data.price;
    const currency = data.products?.at(0)?.product?.Country_sale_id?.currency;

    let isModalOpen = $state(false);

    function openModal() {
        isModalOpen = true;
    }

    function closeModal() {
        isModalOpen = false;
    }
</script>

<div class="relative w-full bg-[#ebe8f3] p-4">
    <div class="my-4 flex flex-nowrap items-center justify-between">
        <div>
            <h4
                class="truncate text-lg font-bold uppercase sm:text-xl"
                title={name}
            >
                {name}
            </h4>
            <p class="font-bold text-gray-500 uppercase">{price} {currency}</p>
        </div>

        <button
            onclick={openModal}
            class="hidden cursor-pointer border-none bg-none font-bold text-[#e77f85] outline-none md:inline-flex"
        >
            {getLocaleString(lang, "packageCardShowDetails")} &gt;
        </button>
    </div>
    <div class="grid w-full grid-cols-2 gap-4">
        {#each data.products as product (product?._id)}
            <div
                class="h-40 overflow-hidden rounded-xl border border-[#e77f85] bg-white p-2 text-center shadow-lg transition-all hover:scale-105 sm:h-45"
            >
                <a
                    href={`/products/${product?._id}`}
                    class="grid h-full w-full grid-rows-2 justify-around gap-2"
                >
                    <img
                        src={`${PUBLIC_IMAGES_URL}${product?.image}`}
                        alt={product?.name}
                        class="h-24 w-full object-contain"
                    />
                    <h5
                        class="m-2 line-clamp-3 truncate text-xs font-normal text-wrap text-gray-700 sm:text-sm"
                        title={product?.name}
                    >
                        {product?.name}
                    </h5>
                </a>
            </div>
        {/each}
    </div>

    <div class="mt-8 flex justify-between text-xs sm:text-sm">
        <button
            onclick={openModal}
            class="inline-flex cursor-pointer border-none bg-none font-bold text-[#e77f85] outline-none md:hidden"
        >
            {getLocaleString(lang, "packageCardShowDetails")} &gt;
        </button>
    </div>
</div>

{#if isModalOpen}
    <ModalContainer closeFunc={closeModal}>
        <div class="h-[90vh] w-[85vw] rounded-md bg-white p-8 shadow-2xl">
            <div class="flex justify-between p-2 text-[#bf6179]">
                <div class="flex items-center gap-1 text-base sm:text-lg">
                    <h4 class="truncate font-bold" title={name}>
                        {name}
                    </h4>
                    <p class="font-bold uppercase">
                        ({price}
                        {currency})
                    </p>
                </div>
                <button onclick={closeModal} class="cursor-pointer text-2xl">
                    <CharmCircleCross />
                </button>
            </div>
            <hr class="my-2 border-gray-300" />
            <div class="h-[80%] overflow-hidden overflow-y-auto">
                <div class="flex w-full flex-wrap gap-4 md:grid md:grid-cols-2">
                    {#each data.products as product (product?._id)}
                        <div
                            class="h-40 overflow-hidden rounded-xl border border-gray-300 bg-white p-2 text-center sm:h-60"
                        >
                            <a
                                href={`/products/${product?._id}`}
                                class="flex h-full w-full flex-row flex-nowrap items-center justify-between gap-2 md:flex-col md:justify-around"
                            >
                                <img
                                    src={`${PUBLIC_IMAGES_URL}${product?.image}`}
                                    alt={product?.name}
                                    class="h-24 w-full object-contain md:w-auto"
                                />
                                <div>
                                    <h5
                                        class="m-2 line-clamp-3 truncate text-xs font-normal text-wrap text-gray-900 sm:text-sm"
                                        title={product?.name}
                                    >
                                        {product?.name}
                                    </h5>
                                </div>
                            </a>
                        </div>
                    {/each}
                </div>
            </div>
            <div
                class="flex items-center justify-center gap-4 text-xs font-bold sm:text-sm"
            >
                <button
                    onclick={closeModal}
                    class="cursor-pointer rounded-full bg-gray-400 px-6 py-4 text-white"
                >
                    {getLocaleString(lang, "packageCardCancel")}
                </button>
            </div>
        </div>
    </ModalContainer>
{/if}
