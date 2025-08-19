<script>
    const { count } = $props();

    const t = Date.now();
</script>

<span aria-label="View Notifications" class="relative inline-flex">
    <div
        class="relative inline-flex cursor-pointer items-center justify-center rounded-[50%] bg-transparent p-2 text-center text-xl transition hover:bg-[#0000000a] sm:text-2xl"
    >
        <svg width="28" height="28" style="e77f85: inline-block;">
            <defs>
                <linearGradient
                    id={`notifications-grad-${t}`}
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
                style={`fill: url("#notifications-grad-${t}"); font-size: 28px;`}
            >
                <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
                <path
                    d="M4 19v-2h2v-7q0-2.075 1.25-3.687T10.5 4.2v-.7q0-.625.438-1.062T12 2t1.063.438T13.5 3.5v.7q2 .5 3.25 2.113T18 10v7h2v2zm8 3q-.825 0-1.412-.587T10 20h4q0 .825-.587 1.413T12 22"
                />
            </svg>
        </svg>
    </div>
    {#if count}
        <span
            class="absolute -end-2 -top-2 flex h-5 w-5 flex-row flex-wrap items-center justify-center rounded-full bg-[#e77f85] p-0.5 text-[0.6rem] text-white sm:text-xs"
        >
            {count}
        </span>
    {/if}
</span>
