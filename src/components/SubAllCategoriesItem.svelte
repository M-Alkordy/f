<script>
    import SubAllCategoriesItem from "./SubAllCategoriesItem.svelte";
    import AkarIconsTriangleRightFill from "./icons/AkarIconsTriangleRightFill.svelte";
    import AkarIconsTriangleLeftFill from "./icons/AkarIconsTriangleLeftFill.svelte";
    import AkarIconsTriangleDownFill from "./icons/AkarIconsTriangleDownFill.svelte";
    import { getContext } from "svelte";

    const { category, bold } = $props();
    const lang = getContext("lang");

    let subMenu = $state(false);

    function toggleSubMenu() {
        subMenu = !subMenu;
    }
</script>

<li class="flex w-full cursor-pointer flex-col items-start">
    <div
        class="flex w-full items-center transition-all hover:bg-[#ddd9] hover:text-[#e77f85]"
    >
        {#if category.children.length > 0}
            <button
                class="flex cursor-pointer items-center justify-center p-1"
                onclick={toggleSubMenu}
            >
                {#if subMenu}
                    <span class="inline-block text-xs">
                        <AkarIconsTriangleDownFill />
                    </span>
                {:else}
                    <span class="inline-block text-xs">
                        {#if lang === "EN"}
                            <AkarIconsTriangleRightFill />
                        {:else if lang === "AR"}
                            <AkarIconsTriangleLeftFill />
                        {/if}
                    </span>
                {/if}
            </button>
        {/if}
        <a
            href={`/categories/${category._id}`}
            class={`w-fit p-1 ${bold ? "font-bold" : "font-light"} text-sm text-nowrap sm:text-base`}
        >
            {category.name}
        </a>
    </div>
    {#if subMenu}
        <ul class="ms-1 w-full">
            {#each category.children as child (child)}
                <SubAllCategoriesItem category={child} bold={false} />
            {/each}
        </ul>
    {/if}
</li>
