<script>
    import { page } from "$app/state";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";

    const { data, changeFunc } = $props();
    const lang = getContext("lang");

    const selected = page.url.searchParams.getAll("attributes") ?? [];

    /**
     * @type {string[]}
     */
    let res = $state(selected ?? []);

    /**
     * @param {{ attributeId: any; valueId: any; }} obj
     */
    function addToRes(obj) {
        res = [...res, obj.valueId];
        changeFunc(res);
    }

    /**
     * @param {{ attributeId: any; valueId: any; }} obj
     */
    function removeFromRes(obj) {
        res = res.filter((i) => !(i === obj.valueId));
        changeFunc(res);
    }
</script>

<aside class="min-w-full ps-4 pt-4 lg:min-w-[16.6667%]">
    <div class="p-2">
        <h2 class="text-lg font-bold sm:text-xl">
            {getLocaleString(lang, "filtersAsideTitle")}
        </h2>
        <div
            class="flex max-h-[30vh] flex-col flex-wrap items-start gap-2 overflow-x-auto rounded-3xl p-4 shadow-2xl lg:max-h-fit"
        >
            {#if data?.length < 1}
                <p class="text-sm sm:text-base">
                    {getLocaleString(lang, "filtersAsideNoFilters")}
                </p>
            {/if}
            {#each data as attributeSection (attributeSection?._id)}
                <div class="my-2">
                    <h3 class="text-base font-bold sm:text-lg">
                        {attributeSection.name}
                    </h3>
                    <div class="flex flex-col flex-wrap text-sm sm:text-base">
                        {#each attributeSection.values as value (value?._id)}
                            <label>
                                <input
                                    type="checkbox"
                                    onchange={(e) => {
                                        const obj = {
                                            attributeId: attributeSection._id,
                                            valueId: value._id,
                                        };
                                        if (e?.target?.checked) {
                                            addToRes(obj);
                                        } else {
                                            removeFromRes(obj);
                                        }
                                    }}
                                    checked={!!selected.find(
                                        (/** @type {string} */ i) =>
                                            i === value._id,
                                    )}
                                    name={value.name}
                                    id={value._id}
                                />
                                {value.name}
                            </label>
                        {/each}
                    </div>
                </div>
            {/each}
        </div>
    </div>
</aside>
