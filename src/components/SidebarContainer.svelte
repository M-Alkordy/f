<script>
    import { fade } from "svelte/transition";
    import { onMount } from "svelte";
    import { onNavigate } from "$app/navigation";

    let { children, closeFunc } = $props();

    onMount(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    });

    onNavigate(() => {
        closeFunc();
    });
</script>

<div
    role="presentation"
    class="fixed inset-0 z-50 flex h-full w-full items-center justify-start backdrop-blur-xs"
    transition:fade
    onclick={(e) => {
        if (e.target === e.currentTarget) {
            closeFunc();
        }
    }}
>
    <div class="relative max-w-[98%]">
        {@render children()}
    </div>
</div>
<svelte:window
    onkeydown={(e) => {
        if (e.key === "Escape") {
            closeFunc();
        }
    }}
/>
