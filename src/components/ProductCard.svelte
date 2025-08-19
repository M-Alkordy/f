<script>
    import GridiconsHeartOutline from "./icons/GridiconsHeartOutline.svelte";
    import MaterialSymbolsStarRateRounded from "./icons/MaterialSymbolsStarRateRounded.svelte";
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getWishlist, setWishlist } from "$lib/globalState.svelte.js";
    import { getContext, onMount } from "svelte";
    import { getLocaleString } from "$lib/locals";
    import { Splide, SplideSlide } from "@splidejs/svelte-splide";

    const { data } = $props();
    const lang = getContext("lang");

    const id = data?._id ?? data?.id;
    const name = data?.name;
    const rate = data?.rate;
    const numberOfRates = data?.numberOfRates;
    const image = data?.main_image;
    const price = data?.variants?.at(0)?.price;
    const discount = data?.discount;
    const currency = data?.Country_sale_id.currency;
    const badgeUp = data?.badge_up;
    const badgeDowns = data?.badges_down ?? [];

    let inWishlist = $state(false);
    onMount(() => {
        inWishlist = !!getWishlist().find(
            (/** @type {{ _id: any; id: any; }} */ i) => {
                return i.id === id || i._id === id;
            },
        );
    });

    function handleToggleWishlist() {
        if (inWishlist) {
            setWishlist(
                getWishlist().filter(
                    (/** @type {{ _id: any; id: any; }} */ i) =>
                        i._id !== id && i.id !== id,
                ),
            );
        } else {
            setWishlist([...getWishlist(), data]);
        }
        inWishlist = !inWishlist;
    }
</script>

<div
    class="relative h-[350px] w-[150px] cursor-pointer overflow-hidden rounded-2xl border border-[#cccccc] bg-white p-2 text-[#000000de] shadow-lg transition-all sm:h-[400px] sm:w-[200px]"
>
    <button
        class="absolute top-0 right-0 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-3xl bg-white p-2 text-center align-middle text-2xl text-gray-500 drop-shadow-md transition-all"
        onclick={handleToggleWishlist}
    >
        <span class={inWishlist ? "text-red-500" : ""}>
            <GridiconsHeartOutline />
        </span>
    </button>
    <a href={`/products/${id}`} class="h-full w-full">
        <div class="bg-white">
            <img
                class="m-auto block h-[175px] object-contain align-middle shadow-sm sm:h-[200px]"
                src={`${PUBLIC_IMAGES_URL}${image}`}
                alt={name}
            />
            {#if badgeUp}
                <div
                    class="absolute top-0 left-0 inline-flex h-6 max-w-full items-center justify-center rounded-tl-[9px] rounded-br-[12px] bg-[#e77f85] align-middle text-[0.6rem] font-bold whitespace-nowrap text-white transition-all sm:text-xs"
                >
                    <span class="px-3 text-ellipsis whitespace-nowrap">
                        {badgeUp.title}
                    </span>
                </div>
            {/if}
        </div>
        <div class="-mt-4 flex justify-end">
            <div
                class="flex w-fit items-center gap-1 rounded-full bg-white px-2 py-1 text-xs shadow-sm sm:text-sm"
            >
                {rate.toFixed(1)}
                <span class="fill-[#bf6179] text-[#bf6179]">
                    <MaterialSymbolsStarRateRounded />
                </span>
                {numberOfRates}
            </div>
        </div>
        <div class="px-2">
            <h3
                title={name}
                class="mb-1 line-clamp-3 min-h-[48px] overflow-hidden text-xs text-ellipsis text-[#404553] sm:min-h-[60px] sm:text-sm"
            >
                {name}
            </h3>
            <div class="min-h-[40px] sm:min-h-[44px]">
                <p class="flex items-baseline justify-start text-xs sm:text-sm">
                    <span class="font-bold uppercase">
                        {#if discount}
                            {#if discount.type === "percent"}
                                {(
                                    price -
                                    price * (discount.value / 100)
                                ).toFixed(0)}
                            {:else}
                                {price - discount.value}
                            {/if}
                        {:else}
                            {price}
                        {/if}
                    </span>
                    <span
                        class="mx-[3px] text-xs font-normal text-[#7d7d7d] uppercase"
                    >
                        {currency}
                    </span>
                </p>

                {#if discount}
                    <span
                        class="text-[0.6rem] font-bold text-[#e77f85] sm:text-xs"
                    >
                        <span
                            class="text-[0.6rem] font-normal text-gray-500 sm:text-xs"
                        >
                            <span class="line-through">
                                {price}
                            </span>
                        </span>
                        <span class="text-[0.6rem] font-bold sm:text-xs">
                            {getLocaleString(lang, "productsDetailsSaved")}
                        </span>
                        {discount.value}{#if discount.type === "percent"}
                            %
                        {/if}
                    </span>
                {/if}
            </div>
            {#if badgeDowns.length > 0}
                <div
                    class="mx-auto mt-8 h-6 w-fit max-w-full rounded-xl bg-[#e77f85] px-2 pt-1 text-[0.7rem] whitespace-nowrap text-white sm:mt-10 sm:text-xs"
                >
                    <Splide
                        options={{
                            arrows: false,
                            pagination: false,
                            direction: "ttb",
                            autoplay: true,
                            height: "24px",
                            heightRatio: 1,
                            autoWidth: true,
                            perMove: 1,
                            perPage: 1,
                            drag: false,
                            pauseOnHover: false,
                            type: badgeDowns.length > 1 ? "loop" : undefined,
                        }}
                    >
                        {#each badgeDowns as badge (badge)}
                            <SplideSlide>
                                <span
                                    class="mx-auto flex h-full max-w-fit whitespace-nowrap"
                                >
                                    {#if !badge.type || badge.type === "text"}
                                        {badge.title}
                                    {:else if badge.type === "image"}
                                        <img
                                            class="block w-full object-contain"
                                            src={`${PUBLIC_IMAGES_URL}${badge.image}`}
                                            alt={badge.title}
                                        />
                                    {/if}
                                </span>
                            </SplideSlide>
                        {/each}
                    </Splide>
                </div>
            {/if}
            <!-- {#if data?.for_me}
                <div class="absolute bottom-2 left-0 isolate overflow-hidden">
                    <div
                        class="inline-flex h-6 max-w-full items-center justify-center rounded-tr-xl rounded-br-xl bg-[#e77f85] align-middle text-[0.6rem] font-bold whitespace-nowrap text-white transition-all sm:text-xs"
                    >
                        <span
                            class="flex h-full w-fit items-center justify-center overflow-hidden px-3 text-center text-ellipsis whitespace-nowrap"
                        >
                            {getLocaleString(lang, "productDetailsExpress")}
                        </span>
                    </div>
                </div>
            {/if} -->
        </div>
    </a>
</div>
