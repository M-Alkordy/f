<script>
    import {
        getSelectedLocationId,
        setSelectedLocationId,
    } from "$lib/globalState.svelte";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";

    const lang = getContext("lang");

    const { locations, closeFunc } = $props();

    let selectedLocationId = $state(getSelectedLocationId());

    function changeDeliveringToCountry() {
        setSelectedLocationId(selectedLocationId);
        closeFunc();
    }
</script>

<div
    class="relative m-8 flex max-h-[90%] max-w-[400px] min-w-[200px] flex-col overflow-y-auto rounded-2xl bg-white p-5 text-black shadow-2xl transition-all"
>
    <div class="flex flex-col justify-between">
        <p
            class="m-0 px-6 py-4 text-center text-sm font-bold text-balance text-[#e77f85] sm:text-base"
        >
            {getLocaleString(lang, "deliveringCountryHeadline")}
        </p>
        <select
            name="delivering-country"
            id="delivering-country"
            class="mb-4 rounded-md border border-[#dddb] px-4 py-1 text-sm outline-none sm:text-base"
            bind:value={selectedLocationId}
            required
        >
            {#if !selectedLocationId}
                <option value="">
                    {getLocaleString(lang, "deliveringCountryChooseALocation")}
                </option>
            {/if}
            {#each locations as location (location._id)}
                <option
                    value={location._id}
                    selected={location._id === selectedLocationId}
                >
                    {location.name}
                </option>
            {/each}
        </select>
        <div class="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <button
                class="relative mt-2.5 inline-flex w-full min-w-16 cursor-pointer items-center justify-center rounded-lg bg-[#a9a9a9] px-4 py-1.5 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg"
                onclick={closeFunc}
            >
                {getLocaleString(lang, "deliveringCountryCancelButton")}
            </button>
            <button
                class="relative mt-2.5 inline-flex w-full min-w-16 cursor-pointer items-center justify-center rounded-lg bg-[#e77f85] px-4 py-1.5 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg"
                onclick={changeDeliveringToCountry}
            >
                {getLocaleString(lang, "deliveringCountryApplyButton")}
            </button>
        </div>
    </div>
</div>
