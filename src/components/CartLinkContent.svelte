<script>
    import { getCartCount, setCartCount } from "$lib/globalState.svelte";
    import { onMount } from "svelte";

    const { count } = $props();

    onMount(() => {
        setCartCount(count ?? 0);
    });
</script>

<span aria-label="View Cart" class="relative inline-flex">
    <div
        class="relative inline-flex cursor-pointer items-center justify-center rounded-[50%] bg-transparent p-2 text-center text-xl transition hover:bg-[#0000000a] sm:text-2xl"
    >
        <svg width="28" height="28" style="e77f85: inline-block;">
            <defs>
                <linearGradient
                    id="cart-grad"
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
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                style="fill: url(&quot;#cart-grad&quot;); font-size: 28px;"
            >
                <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
                <path
                    d="M7 22q-.825 0-1.412-.587T5 20t.588-1.412T7 18t1.413.588T9 20t-.587 1.413T7 22m10 0q-.825 0-1.412-.587T15 20t.588-1.412T17 18t1.413.588T19 20t-.587 1.413T17 22M5.2 4h14.75q.575 0 .875.513t.025 1.037l-3.55 6.4q-.275.5-.737.775T15.55 13H8.1L7 15h12v2H7q-1.125 0-1.7-.987t-.05-1.963L6.6 11.6L3 4H1V2h3.25z"
                />
            </svg>
        </svg>
    </div>
    {#if getCartCount()}
        <span
            class="absolute -end-2 -top-2 flex h-5 w-5 flex-row flex-wrap items-center justify-center rounded-full bg-[#e77f85] p-0.5 text-[0.6rem] text-white sm:text-xs"
        >
            {getCartCount()}
        </span>
    {/if}
</span>
