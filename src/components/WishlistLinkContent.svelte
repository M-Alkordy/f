<script>
    import { getWishlist, setWishlist } from "$lib/globalState.svelte";
    import { onMount } from "svelte";

    onMount(() => {
        setWishlist(JSON.parse(localStorage?.getItem("wishlist") ?? "[]"));
    });
</script>

<span aria-label="View Wishlist" class="relative inline-flex">
    <div
        class="relative inline-flex cursor-pointer items-center justify-center rounded-[50%] bg-transparent p-2 text-center text-xl transition hover:bg-[#0000000a] sm:text-2xl"
    >
        <svg width="28" height="28" style="e77f85: inline-block;">
            <defs>
                <linearGradient
                    id="wishlist-grad"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                >
                    <stop
                        offset="5%"
                        style="stop-color: #bf6179; stop-opacity: 1;"
                    >
                    </stop>
                    <stop
                        offset="100%"
                        style="stop-color: #e77f85; stop-opacity: 1;"
                    >
                    </stop>
                </linearGradient>
            </defs>
            <svg
                stroke="currentColor"
                fill="currentColor"
                stroke-width="0"
                viewBox="0 0 24 24"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
                style="fill: url(&quot;#wishlist-grad&quot;); font-size: 28px;"
            >
                <path
                    d="M14 20.408c-.492.308-.903.546-1.192.709-.153.086-.308.17-.463.252h-.002a.75.75 0 0 1-.686 0 16.709 16.709 0 0 1-.465-.252 31.147 31.147 0 0 1-4.803-3.34C3.8 15.572 1 12.331 1 8.513 1 5.052 3.829 2.5 6.736 2.5 9.03 2.5 10.881 3.726 12 5.605 13.12 3.726 14.97 2.5 17.264 2.5 20.17 2.5 23 5.052 23 8.514c0 3.818-2.801 7.06-5.389 9.262A31.146 31.146 0 0 1 14 20.408Z"
                >
                </path>
            </svg>
        </svg>
    </div>
    {#if getWishlist()?.length}
        <span
            class="absolute -end-2 -top-2 flex h-5 w-5 flex-row flex-wrap items-center justify-center rounded-full bg-[#e77f85] p-0.5 text-[0.6rem] text-white sm:text-xs"
        >
            {getWishlist()?.length}
        </span>
    {/if}
</span>
