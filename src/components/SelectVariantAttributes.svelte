<script>
    const { data, updateFunc, id } = $props();

    let set = new Set();
    for (let i = 0; i < data.length; i++) {
        const element = data[i];
        for (let j = 0; j < element.attributes.length; j++) {
            const attribute = element.attributes[j];
            set.add(attribute.name);
        }
    }

    let selected = $state({});
    $effect(() => {
        let initialVariant = null;

        // Try to find the variant matching the received variantId
        if (id) {
            initialVariant = data.find(
                (/** @type {{ id: string; }} */ variant) => variant.id === id,
            );
        }

        // If not found, fallback to the first variant
        if (!initialVariant) {
            initialVariant = data[0];
        }

        // Now preselect its attributes
        initialVariant.attributes.forEach(
            (/** @type {{ name: string; value: string; }} */ attr) => {
                selected[attr.name] = attr.value;
            },
        );
    });

    // Get available values for each attribute based on current filtered variants
    const availableOptions = $derived.by(() => {
        const options = {};

        set.keys().forEach((attrName) => {
            options[attrName] = new Set();

            // Create a "partial" filteredVariants that does NOT filter by this attrName
            const partiallyFiltered = data.filter(
                (/** @type {{ attributes: any[]; }} */ variant) => {
                    return Object.entries(selected).every(([name, value]) => {
                        if (name === attrName) return true; // ignore this attribute while filtering
                        return variant.attributes.find(
                            (attr) =>
                                attr.name === name && attr.value === value,
                        );
                    });
                },
            );

            // Now collect possible options for this attribute
            partiallyFiltered.forEach(
                (/** @type {{ attributes: any[]; }} */ variant) => {
                    const attr = variant.attributes.find(
                        (a) => a.name === attrName,
                    );
                    if (attr) {
                        options[attrName].add(attr.value);
                    }
                },
            );
        });

        return options;
    });

    /**
     * @param {string} name
     * @param {string} value
     */
    function selectValue(name, value) {
        selected[name] = value;
    }

    // The currently matched variant (if full match exists)
    const selectedVariant = $derived.by(() => {
        if (Object.keys(selected).length !== set.keys().toArray().length) {
            // Not all attributes selected yet
            return null;
        }

        // Find the variant that exactly matches all selected attributes
        return (
            data.find((/** @type {{ attributes: any[]; }} */ variant) => {
                return set.keys().every((/** @type {string} */ attrName) => {
                    const attr = variant.attributes.find(
                        (a) => a.name === attrName,
                    );
                    return attr && attr.value === selected[attrName];
                });
            }) || null
        );
    });

    $effect(() => {
        if (selectedVariant) {
            updateFunc(selectedVariant.id);
        }
    });
</script>

{#if data.length > 1 && set.size > 0}
    <div class="flex flex-col">
        {#each set.keys() as attrName (attrName)}
            <div class="my-2">
                <h4 class="mb-1 text-base font-bold sm:text-lg">{attrName}</h4>
                <div class="flex flex-wrap gap-2">
                    {#each Array.from(availableOptions[attrName] || []) as value (value)}
                        <button
                            class={`cursor-pointer rounded-full px-2 py-1 text-xs outline outline-[#bf6179] hover:bg-gray-200 hover:outline-2 sm:text-sm ${selected[attrName] === value ? "bg-gray-200 outline-2 outline-[#e77f85]" : ""}`}
                            onclick={() => selectValue(attrName, value)}
                        >
                            {value}
                        </button>
                    {/each}
                </div>
            </div>
        {/each}
    </div>
{/if}
