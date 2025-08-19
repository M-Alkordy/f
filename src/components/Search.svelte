<script>
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import { fade } from "svelte/transition";
    import IonSearch from "./icons/IonSearch.svelte";

    const lang = getContext("lang");

    let suggestionsList = $state(false);
    let suggestions = $state();
    let timeoutId = $state(0);
    let searchQuery = $state(page.url.searchParams.get("query") ?? "");

    /**
     * @param {SubmitEvent} e
     */
    function handleSearchSubmit(e) {
        e.preventDefault();
        goto(`/search?query=${searchQuery}`, {
            keepFocus: true,
            invalidate: ["/search"],
        });
    }

    async function handleSearchQueryChange() {
        if (searchQuery === "") {
            suggestionsList = false;
            return;
        }
        suggestionsList = true;

        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
            try {
                const response = await fetch(
                    `/search?query=${searchQuery}&type=suggestions`,
                );
                const data = await response.json();
                suggestions = data;
            } catch (err) {
                console.log(err);
            }
        }, 300);
    }
</script>

<form
    action={`/search?query=${searchQuery}&type=suggestions`}
    class="group relative flex w-full flex-grow items-center justify-between rounded-[50px] bg-[#fafafa] p-2.5 shadow-md focus-within:border focus-within:border-[#e77f85] sm:order-last xl:order-none xl:max-w-[25%]"
    onsubmit={handleSearchSubmit}
>
    <input
        type="text"
        class="w-full border-none bg-none px-2.5 text-base text-black outline-none"
        placeholder={getLocaleString(lang, "headerSearchTikmool")}
        bind:value={searchQuery}
        oninput={handleSearchQueryChange}
    />
    <button
        class="flex cursor-pointer items-center border-none bg-none text-xl text-black outline-none"
        type="submit"
    >
        <IonSearch />
    </button>
    {#if suggestionsList && suggestions?.length > 0}
        <div
            transition:fade
            class="absolute top-full z-20 hidden h-fit max-h-screen w-[95%] overflow-hidden rounded-lg bg-white px-2 py-2 shadow-2xl group-focus-within:block"
        >
            <ul>
                {#each suggestions as suggestion (suggestion?._id)}
                    <li class="w-full">
                        <a
                            class="inline-block w-full truncate p-1 text-sm font-normal transition-all hover:bg-[#ddd9] hover:tracking-wide hover:text-[#e77f85] sm:text-base"
                            href={`/products/${suggestion._id}`}
                        >
                            {suggestion.name}
                        </a>
                    </li>
                {/each}
            </ul>
        </div>
    {/if}
</form>
