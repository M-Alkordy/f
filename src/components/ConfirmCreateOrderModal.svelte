<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";

    const { closeFunc } = $props();

    const lang = getContext("lang");
</script>

<div class="rounded-lg bg-white p-6 shadow-2xl">
    <h3 class="mb-4 text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "cartConfirmOrderTitle")}
    </h3>
    <p class="mb-4 text-sm sm:text-base">
        {getLocaleString(lang, "cartConfirmOrderMessage")}
    </p>
    <div class="flex justify-end gap-4 text-xs sm:text-sm">
        <button
            class="cursor-pointer rounded-lg bg-gray-200 px-4 py-2 font-bold hover:bg-gray-300"
            onclick={() => {
                closeFunc(false);
            }}
        >
            {getLocaleString(lang, "cartConfirmOrderCancel")}
        </button>
        <button
            class="cursor-pointer rounded-lg bg-[#e77f85] px-4 py-2 font-bold text-white hover:bg-[#bf6179]"
            onclick={() => {
                closeFunc(true);
            }}
        >
            {getLocaleString(lang, "cartConfirmOrder")}
        </button>
    </div>
</div>
