<script>
    import { PUBLIC_API_URL, PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals/index.js";
    import { Splide, SplideSlide, SplideTrack } from "@splidejs/svelte-splide";
    import { getContext, onMount } from "svelte";
    import GridiconsHeartOutline from "../../../components/icons/GridiconsHeartOutline.svelte";
    import MaterialSymbolsStarRateRounded from "../../../components/icons/MaterialSymbolsStarRateRounded.svelte";
    import MagnifiableImage from "../../../components/MagnifiableImage.svelte";
    import ProductDetailsIcons from "../../../components/ProductDetailsIcons.svelte";
    import {
        getShowSplideArrows,
        getWishlist,
        setCartCount,
        setWishlist,
    } from "$lib/globalState.svelte";
    import Reviews from "../../../components/Reviews.svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "../../../components/LoadingOverlay.svelte";
    import ProductActions from "../../../components/ProductActions.svelte";
    import SelectVariantAttributes from "../../../components/SelectVariantAttributes.svelte";
    import RecommendationsSection from "../../../components/RecommendationsSection.svelte";

    const { data } = $props();

    const lang = getContext("lang");
    const dir = lang === "EN" ? "ltr" : lang === "AR" ? "rtl" : "ltr";

    let product = $derived(data.product);
    // $effect(() => {
    //     product = data.product;
    // });

    let quantity = $state();
    let inWishlist = $state(false);
    onMount(() => {
        inWishlist = !!getWishlist().find(
            (/** @type {{ _id: any; id: any; }} */ i) => {
                return i.id === product?.id || i._id === product?.id;
            },
        );
    });
    let currentVariantIndex = $state(0);
    let selectedImageIndex = $state(0);
    let hoveredImageIndex = $state(-1);
    let showMoreProductDetails = $state(false);
    let derivedProductDetails = $derived(
        showMoreProductDetails
            ? product?.detailProduct
            : product?.detailProduct?.slice(0, 7),
    );

    function handleToggleWishlist() {
        if (inWishlist) {
            setWishlist(
                getWishlist().filter(
                    (/** @type {{ _id: any; id: any; }} */ i) =>
                        i._id !== product?.id && i.id !== product?.id,
                ),
            );
        } else {
            setWishlist([...getWishlist(), product]);
        }
        inWishlist = !inWishlist;
    }

    /**@type {any} */
    let variants = $derived.by(() => {
        const tmp =
            product?.variants
                ?.filter(
                    (/** @type {{ attributes: string | any[]; }} */ i) =>
                        i.attributes?.length > 0,
                )
                .map((/** @type {any} */ i) => {
                    return {
                        id: i._id,
                        price: i.price,
                        finalPrice: i.finalPrice,
                        discount: product?.discount,
                        offer: i.offer,
                        stock: i.stock,
                        sku: i.sku,
                        images:
                            i.images?.length > 0 ? i.images : product?.images,
                        attributes: i.attributes,
                    };
                }) ?? [];
        return tmp.length < 1
            ? [
                  {
                      id: product?.variants[0]._id,
                      price: product?.variants[0].price,
                      finalPrice: product?.variants[0].finalPrice,
                      discount: product?.discount,
                      offer: product?.variants[0].offer,
                      stock: product?.variants[0].stock,
                      sku: product?.variants[0].sku,
                      images:
                          product?.variants[0].images?.length > 0
                              ? product?.variants[0].images
                              : product?.images,
                      attributes: product?.variants[0].attributes,
                  },
              ]
            : tmp;
    });

    const badges = $derived([product?.badge_up, ...product?.badges_down]);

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
                        productId: product?.id,
                        variantId: variants[currentVariantIndex].id,
                        quantity: quantity,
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
            return;
        } else {
            setCartCount(
                data?.data?.products?.length + data?.data?.packages?.length,
            );
            loading = false;
            toast.success(getLocaleString(lang, "toastItemAddedSuccessfully"), {
                position: "top-end",
            });
        }
    }

    let sliderRef = $state();
    let trackRef = $state();
    let showArrows = $state(false);
    function updateShowArrows() {
        showArrows =
            getShowSplideArrows() &&
            sliderRef?.clientWidth <= trackRef?.clientWidth;
    }
    onMount(updateShowArrows);
</script>

<svelte:window onresize={updateShowArrows} />

{#key product}
    {#key currentVariantIndex}
        <div
            class="relative grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5"
        >
            <div class="flex w-full flex-col xl:col-span-2">
                <div>
                    <div
                        class="mx-auto h-[300px] w-[300px] overflow-hidden rounded-xl"
                    >
                        {#if hoveredImageIndex !== -1}
                            <MagnifiableImage
                                link={`${PUBLIC_IMAGES_URL}/${variants[currentVariantIndex].images[hoveredImageIndex]}`}
                                name={product?.name}
                            />
                        {:else}
                            <MagnifiableImage
                                link={`${PUBLIC_IMAGES_URL}/${variants[currentVariantIndex].images[selectedImageIndex]}`}
                                name={product?.name}
                            />
                        {/if}
                    </div>

                    {#if variants[currentVariantIndex].images.length > 0}
                        {#key showArrows}
                            <div class="max-w-full" bind:this={sliderRef}>
                                <div class="mx-auto my-2 w-fit">
                                    <Splide
                                        options={{
                                            rewind: true,
                                            drag:
                                                variants[currentVariantIndex]
                                                    .images.length > 1
                                                    ? "free"
                                                    : false,
                                            gap: "0.5rem",
                                            padding: showArrows
                                                ? "3rem"
                                                : undefined,
                                            perMove: 1,
                                            perPage: 1,
                                            autoHeight: true,
                                            autoWidth: true,
                                            pagination: false,
                                            wheel: false,
                                            waitForTransition: true,
                                            direction: dir,
                                            arrows: showArrows,
                                        }}
                                        hasTrack={false}
                                    >
                                        <div
                                            class="max-w-fit"
                                            bind:this={trackRef}
                                        >
                                            <SplideTrack>
                                                {#each variants[currentVariantIndex].images as image, idx (idx)}
                                                    <SplideSlide>
                                                        <button
                                                            class="h-16 cursor-pointer overflow-hidden rounded-md border-2 border-[#bf6179] select-none"
                                                            onpointerover={() => {
                                                                hoveredImageIndex =
                                                                    idx;
                                                            }}
                                                            onpointerleave={() => {
                                                                hoveredImageIndex =
                                                                    -1;
                                                            }}
                                                            onclick={() => {
                                                                selectedImageIndex =
                                                                    idx;
                                                            }}
                                                        >
                                                            <img
                                                                class="aspect-square h-full object-contain"
                                                                src={`${PUBLIC_IMAGES_URL}/${image}`}
                                                                alt={product?.name}
                                                            />
                                                        </button>
                                                    </SplideSlide>
                                                {/each}
                                            </SplideTrack>
                                        </div>
                                    </Splide>
                                </div>
                            </div>
                        {/key}
                    {/if}
                </div>

                <div
                    class="flex w-full items-center justify-between gap-2 text-xs sm:text-sm"
                >
                    <select
                        class="cursor-pointer border border-gray-300 bg-white p-2"
                        name="count"
                        id="count"
                        bind:value={quantity}
                    >
                        {#each new Array(Math.min(variants[currentVariantIndex].stock ?? 1, 1000)) as _, i (i)}
                            <option value={i + 1}>{i + 1}</option>
                        {/each}
                    </select>
                    <button
                        onclick={addToCart}
                        class="w-full cursor-pointer rounded bg-[#bf6179] px-4 py-4 text-white uppercase"
                    >
                        {getLocaleString(lang, "productsDetailsAddToCart")}
                    </button>
                    <button
                        onclick={handleToggleWishlist}
                        class={`cursor-pointer rounded bg-white p-4 text-xl shadow-lg ${inWishlist ? "text-red-500" : ""}`}
                    >
                        <GridiconsHeartOutline />
                    </button>
                </div>
            </div>

            <div class="flex w-full flex-col xl:col-span-2">
                {#if badges?.length > 0 || product?.for_me}
                    <div class="my-4 flex flex-wrap gap-1">
                        {#if product?.for_me}
                            <span
                                class="truncate rounded-full bg-[#e77f85] px-2 py-1 text-[0.6rem] whitespace-nowrap text-white sm:text-xs"
                            >
                                {getLocaleString(lang, "productDetailsExpress")}
                            </span>
                        {/if}
                        {#each badges as badge (badge?.title)}
                            {#if badge?.title}
                                <span
                                    class="truncate rounded-full bg-[#e77f85] px-2 py-1 text-[0.6rem] whitespace-nowrap text-white sm:text-xs"
                                >
                                    {badge?.title}
                                </span>
                            {/if}
                        {/each}
                    </div>
                {/if}
                <div class="flex flex-col gap-1 text-xs sm:text-sm">
                    {#if product?.category}
                        <a
                            class="w-fit cursor-pointer font-bold text-[#bf6179] hover:underline"
                            href={`/categories/${product?.category?.id}`}
                        >
                            {getLocaleString(
                                lang,
                                "productsDetailsVisitTheCategory",
                            )}
                            {product?.category?.name}
                            {getLocaleString(lang, "productsDetailsCategory")}
                        </a>
                    {/if}
                    {#if product?.brand}
                        <a
                            class="w-fit cursor-pointer font-bold text-[#bf6179] hover:underline"
                            href={`/brands/${product?.brand?.id}`}
                        >
                            {getLocaleString(
                                lang,
                                "productsDetailsVisitTheBrand",
                            )}
                            {product?.brand?.name}
                            {getLocaleString(lang, "productsDetailsBrand")}
                        </a>
                    {/if}
                    {#if product?.for_me !== 1 && product?.owner && product?.owner?.is_seen === 1}
                        <a
                            class="w-fit cursor-pointer font-bold text-[#bf6179] hover:underline"
                            href={`/vendors/${product?.owner?.id}`}
                        >
                            {getLocaleString(
                                lang,
                                "productsDetailsVisitTheVendor",
                            )}
                            {product?.owner?.name}
                            {getLocaleString(lang, "productsDetailsVendor")}
                        </a>
                    {/if}
                </div>
                <h2
                    class="my-2 text-lg font-bold sm:text-xl"
                    title={product?.name}
                >
                    {product?.name}
                </h2>
                <div class="flex items-center gap-4">
                    {#if product?.model_number}
                        <span class="text-[0.6rem] sm:text-xs">
                            {getLocaleString(
                                lang,
                                "productDetailsModelNumber",
                            )}:
                            <span class="font-bold">
                                {product?.model_number}
                            </span>
                        </span>
                    {/if}
                    {#if variants[currentVariantIndex]?.sku}
                        <span class="text-[0.6rem] sm:text-xs">
                            {getLocaleString(lang, "productDetailsSKU")}:
                            <span class="font-bold">
                                {variants[currentVariantIndex]?.sku}
                            </span>
                        </span>
                    {/if}
                    <div
                        class="flex w-fit gap-1 rounded-full bg-white p-2 text-xs shadow-lg sm:text-sm"
                    >
                        {product?.rate?.toFixed(1)}
                        <span class="fill-[#bf6179] text-[#bf6179]">
                            <MaterialSymbolsStarRateRounded />
                        </span>
                        {product?.numberOfRates}
                    </div>
                </div>
                <div class="my-4 font-medium text-gray-500">
                    <p>
                        {getLocaleString(lang, "productsDetailsNow")}
                        <span
                            class="text-2xl font-black text-black sm:text-3xl"
                        >
                            {variants[currentVariantIndex].finalPrice}
                        </span>
                        <span
                            class="text-lg font-bold text-black uppercase sm:text-xl"
                        >
                            {product?.Country_sale_id.currency}
                        </span>
                    </p>
                    <p>
                        {#if variants[currentVariantIndex].price !== variants[currentVariantIndex].finalPrice}
                            <span
                                class="text-xs text-gray-700 line-through sm:text-sm"
                            >
                                {variants[currentVariantIndex].price}
                            </span>
                        {/if}
                        {#if variants[currentVariantIndex].discount}
                            <span
                                class="text-base font-bold text-[#e77f85] sm:text-lg"
                            >
                                <span class="text-xs font-semibold sm:text-sm">
                                    {getLocaleString(
                                        lang,
                                        "productsDetailsSaved",
                                    )}
                                </span>
                                {variants[currentVariantIndex].discount
                                    .value}{#if variants[currentVariantIndex].discount.type === "percent"}
                                    %
                                {/if}
                            </span>
                        {/if}
                    </p>
                </div>
                {#if product?.icons?.length > 0}
                    <ProductDetailsIcons data={product?.icons} />
                {/if}
                {#if variants.length > 1}
                    <div class="flex flex-wrap gap-2">
                        <SelectVariantAttributes
                            data={variants}
                            id={variants[currentVariantIndex].id}
                            updateFunc={(/** @type {string} */ id) => {
                                currentVariantIndex = variants.findIndex(
                                    (/** @type {{ id: string; }} */ i) =>
                                        i.id === id,
                                );
                            }}
                        />
                    </div>
                {/if}
            </div>

            <div class="col-auto md:col-span-2 xl:col-span-1">
                <ProductActions
                    deliveryTime={0}
                    deliveryTimeUnit=""
                    icons={product?.icons ?? []}
                />
            </div>
            {#if loading}
                <LoadingOverlay />
            {/if}
        </div>
    {/key}

    <div class="my-4">
        <h2 class="text-xl font-bold text-[#e77f85] sm:text-2xl">
            {getLocaleString(lang, "productsDetailsOverview")}
        </h2>
        <div class="grid grid-cols-1 gap-4 p-2 md:grid-cols-3">
            {#if product?.description}
                <div class="md:col-span-2">
                    <h3 class="text-base font-medium text-[#bf6179] sm:text-lg">
                        {getLocaleString(
                            lang,
                            "productsDetailsAboutThisProduct",
                        )}
                    </h3>
                    <div class="w-full overflow-x-auto overflow-y-clip">
                        {@html product?.description}
                    </div>
                </div>
            {/if}
            {#if derivedProductDetails?.length > 0}
                <div class="md:col-span-1">
                    <h3 class="text-base font-medium text-[#bf6179] sm:text-lg">
                        {getLocaleString(lang, "productsDetailsProductDetails")}
                    </h3>
                    <div
                        class="mt-4 w-full overflow-hidden rounded-lg border text-xs sm:text-sm"
                    >
                        <table class="w-full border-collapse">
                            <tbody>
                                {#each derivedProductDetails as detail (detail?.key)}
                                    <tr class="border-b">
                                        <td
                                            class="bg-gray-200 p-3 text-start font-bold"
                                        >
                                            {detail?.key}
                                        </td>
                                        <td
                                            class="bg-white p-3 text-start font-medium"
                                        >
                                            <span class="whitespace-pre-wrap">
                                                {detail?.value}
                                            </span>
                                        </td>
                                    </tr>
                                {/each}
                            </tbody>
                        </table>
                    </div>

                    {#if product?.detailproduct?.length > 7}
                        <div class="mt-2 text-center text-xs sm:text-sm">
                            <button
                                class="cursor-pointer text-gray-600 hover:underline"
                                onclick={() => {
                                    showMoreProductDetails =
                                        !showMoreProductDetails;
                                }}
                            >
                                {showMoreProductDetails
                                    ? "Show Less"
                                    : "Show More"}
                            </button>
                        </div>
                    {/if}
                </div>
            {/if}
        </div>
    </div>

    <hr class="my-4 border-gray-300" />

    {#if product?.similarProducts?.length > 0}
        <RecommendationsSection data={product.similarProducts} />
        <div class="my-4"></div>
    {/if}

    <div>
        <Reviews
            productId={product?.id}
            data={data.reviews}
            pagination={data.reviewsPagination}
            reviewAbility={data.reviewAbility}
        />
    </div>
{/key}
