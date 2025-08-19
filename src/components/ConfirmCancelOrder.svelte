<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";

    const { closeFunc } = $props();

    const lang = getContext("lang");
</script>

<div class="rounded-lg bg-white p-6 shadow-2xl">
    <h3 class="mb-4 text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "ordersCancelItemModalAreYouSureCancel")}
    </h3>
    <p class="mb-4 text-sm sm:text-base">
        {getLocaleString(lang, "ordersCancelItemModalAreYouSureCancelMessage")}
    </p>
    <div class="flex justify-end gap-4 text-xs sm:text-sm">
        <button
            class="cursor-pointer rounded-lg bg-gray-200 px-4 py-2 font-bold hover:bg-gray-300"
            onclick={() => {
                closeFunc(false);
            }}
        >
            {getLocaleString(lang, "ordersCancelItemModalKeep")}
        </button>
        <button
            class="cursor-pointer rounded-lg bg-red-600 px-4 py-2 font-bold text-white hover:bg-red-700"
            onclick={() => {
                closeFunc(true);
            }}
        >
            {getLocaleString(lang, "ordersCancelItemModalCancel")}
        </button>
    </div>
</div>
