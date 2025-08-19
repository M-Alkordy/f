<script>
    import NotificationsButtonContent from "./NotificationsButtonContent.svelte";
    import NotificationsMenu from "./NotificationsMenu.svelte";

    const { data, pagination, isForSmallScreen } = $props();

    let menu = $state(false);
</script>

<div
    class={isForSmallScreen
        ? "relative sm:hidden"
        : "relative hidden sm:inline-block"}
    onpointerleave={() => {
        menu = false;
    }}
    onfocusout={() => {
        menu = false;
    }}
>
    <button
        onclick={() => {
            menu = !menu;
        }}
        class="hover:text-[#e77f85]"
    >
        <NotificationsButtonContent count={data?.length} />
    </button>
    {#if menu}
        <NotificationsMenu {data} {pagination} />
    {/if}
</div>
