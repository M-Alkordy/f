<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import { fade } from "svelte/transition";
    import noNotifications from "$lib/assets/images/no_notifications.png";

    const { data /*, pagination*/ } = $props();
    const lang = getContext("lang");
</script>

<div
    class="absolute -end-full top-full z-20 h-[50dvh] w-3xs overflow-hidden rounded-lg bg-white px-2 py-2 shadow-2xl"
    transition:fade
>
    <h3 class="p-4 text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "notificationsMenuTitle")}
    </h3>
    {#if data.length > 0}
        <ul class="mb-4 max-h-[80%] overflow-y-auto">
            {#each data as notification (notification)}
                <li class="flex flex-col gap-2 p-4">
                    <div class="flex flex-col">
                        <p
                            class="text-sm font-bold text-[#bf6179] sm:text-base"
                        >
                            {notification.title}
                        </p>
                        <p class="text-[0.6rem] sm:text-xs">
                            {notification.message}
                        </p>
                    </div>
                    <hr class="border-gray-200" />
                </li>
            {/each}
        </ul>
    {:else}
        <div class="flex flex-col items-center justify-center">
            <img
                src={noNotifications}
                alt="No Notifications"
                class="h-auto w-10"
            />
            <p class="mt-1 text-lg text-[#bf6179] sm:text-xl">
                {getLocaleString(lang, "notificationsMenuNoNotifications")}
            </p>
        </div>
    {/if}
</div>
