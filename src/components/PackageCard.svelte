<script>
    import { PUBLIC_API_URL, PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import ModalContainer from "./ModalContainer.svelte";
    import CharmCircleCross from "./icons/CharmCircleCross.svelte";
    import { setCartCount } from "$lib/globalState.svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const { data } = $props();
    const lang = getContext("lang");

    const id = data._id ?? data.packageId;
    const name = data.name;
    const price = data.price;
    const currency = data.products?.at(0)?.product?.Country_sale_id?.currency;

    let remainingTimeMS = $state(
        new Date(data.end_date).getTime() - Date.now(),
    );
    let remainingTimeDays = $state(0);
    let remainingTimeHours = $state(0);
    let remainingTimeMinutes = $state(0);
    let remainingTimeSeconds = $state(0);

    let isModalOpen = $state(false);

    function openModal() {
        isModalOpen = true;
    }

    function closeModal() {
        isModalOpen = false;
    }

    setInterval(() => {
        remainingTimeMS = new Date(data.end_date).getTime() - Date.now();
        remainingTimeDays = Math.floor(remainingTimeMS / (1000 * 3600 * 24));
        remainingTimeMS %= 1000 * 3600 * 24;
        remainingTimeHours = Math.floor(remainingTimeMS / (1000 * 3600));
        remainingTimeMS %= 1000 * 3600;
        remainingTimeMinutes = Math.floor(remainingTimeMS / (1000 * 60));
        remainingTimeMS %= 1000 * 60;
        remainingTimeSeconds = Math.floor(remainingTimeMS / 1000);
    }, 1000);

    const products = data.products?.map(
        (/** @type {{ product: any; }} */ i) => i.product,
    );

    const token = getContext("token");
    /**
     * @type {any[]}
     */
    let errors = $state([]);
    let loading = $state(false);

    /**
     * @param {{ preventDefault: () => void; }} e
     */
    async function addToCart(e) {
        e?.preventDefault();

        if (token === "") {
            toast.error(getLocaleString(lang, "toastNoToken"), {
                position: "top-end",
            });
            return;
        }

        loading = true;
        let data;

        try {
            const response = await fetch(
                `${PUBLIC_API_URL}/user/addToCart?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        packageId: id,
                        quantity: 1,
                    }),
                },
            );
            data = await response.json();
        } catch (/** @type {any} */ err) {
            loading = false;
            toast.error(err.toString(), {
                position: "top-end",
            });
        }

        if (!data?.success) {
            errors = [data?.message, ...(data?.errors ?? [])];
            loading = false;
            toast.error(errors.toString(), {
                position: "top-end",
            });
            errors = [];
        } else {
            setCartCount(
                data?.data?.products?.length + data?.data?.packages?.length,
            );
            loading = false;
            toast.success(
                getLocaleString(lang, "toastPackageAddedSuccessfully"),
                {
                    position: "top-end",
                },
            );
            closeModal();
        }
    }
</script>

<div class="relative w-full bg-[#ebe8f3] p-4 xl:max-w-[600px]">
    <div
        class="my-4 flex flex-col flex-nowrap items-center justify-between text-center sm:flex-row sm:text-start"
    >
        <div>
            <h4
                class="truncate text-lg font-bold uppercase sm:text-xl"
                title={name}
            >
                {name}
            </h4>
            <p class="font-bold text-gray-500 uppercase">{price} {currency}</p>
        </div>
        <span
            class="rounded-full bg-linear-[to_top_left,#bf6179_5%,#e77f85_100%] px-2 py-1 text-xs text-white shadow-lg sm:text-sm"
        >
            {remainingTimeDays}D : {remainingTimeHours}H : {remainingTimeMinutes}M
            : {remainingTimeSeconds}S
        </span>

        <button
            onclick={openModal}
            class="hidden cursor-pointer border-none bg-none font-bold text-[#e77f85] outline-none md:inline-flex"
        >
            {getLocaleString(lang, "packageCardShowDetails")} &gt;
        </button>
    </div>
    <div class="grid w-full grid-cols-2 gap-4">
        {#each products as product (product?._id)}
            <div
                class="h-45 overflow-hidden rounded-xl border border-[#e77f85] bg-white p-2 text-center shadow-lg transition-all hover:scale-105 sm:h-50"
            >
                <a
                    href={`/products/${product?._id}`}
                    class="grid h-full w-full grid-rows-2 justify-around gap-2"
                >
                    <img
                        src={`${PUBLIC_IMAGES_URL}${product?.main_image}`}
                        alt={product?.name}
                        class="h-24 w-full object-contain"
                    />
                    <div>
                        <h5
                            class="m-2 line-clamp-3 truncate text-xs font-normal text-wrap text-gray-700 sm:text-sm"
                            title={product?.name}
                        >
                            {product?.name}
                        </h5>
                        <p class="text-xs font-bold uppercase sm:text-sm">
                            {product?.variants[0]?.price}
                            {currency}
                        </p>
                    </div>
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
        <div
            class="relative flex h-[90vh] w-[85vw] flex-col rounded-md bg-white p-8 shadow-2xl"
        >
            <div class="flex w-full justify-between p-2 text-[#bf6179]">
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
                    {#each products as product (product?._id)}
                        <div
                            class="h-40 overflow-hidden rounded-xl border border-gray-300 bg-white p-2 text-center sm:h-60"
                        >
                            <a
                                href={`/products/${product?._id}`}
                                class="flex h-full w-full flex-row flex-nowrap items-center justify-between gap-2 md:flex-col md:justify-around"
                            >
                                <img
                                    src={`${PUBLIC_IMAGES_URL}${product?.main_image}`}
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
                                    <p
                                        class="text-xs font-bold uppercase sm:text-sm"
                                    >
                                        {product?.variants[0]?.price}
                                        {currency}
                                    </p>
                                </div>
                            </a>
                        </div>
                    {/each}
                </div>
            </div>
            <div
                class="flex items-center justify-center gap-4 pt-4 text-xs font-bold sm:text-sm"
            >
                <button
                    onclick={addToCart}
                    class="cursor-pointer rounded-full bg-[#e77f85] px-6 py-4 text-nowrap text-white"
                >
                    {getLocaleString(lang, "packageCardAddToCart")}
                </button>
                <button
                    onclick={closeModal}
                    class="cursor-pointer rounded-full bg-gray-400 px-6 py-4 text-white"
                >
                    {getLocaleString(lang, "packageCardCancel")}
                </button>
            </div>
            {#if loading}
                <LoadingOverlay />
            {/if}
        </div>
    </ModalContainer>
{/if}
