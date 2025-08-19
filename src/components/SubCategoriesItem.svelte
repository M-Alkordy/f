<script>
    import SubCategoriesItem from "./SubCategoriesItem.svelte";
    const { category } = $props();
</script>

<li class="max-h-full">
    <a
        href={`/categories/${category._id}`}
        class={`${category.children.length > 0 ? "text-base font-semibold text-[#bf6179] sm:text-lg" : "hover:text-[#e77f85]"} w-fit p-1 text-nowrap transition-all hover:ms-1`}
    >
        {category.name}
    </a>
    <ul class="flex flex-col">
        {#each category.children as child (child)}
            <SubCategoriesItem category={child} />
        {/each}
    </ul>
</li>
