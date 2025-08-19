<script>
    import { PUBLIC_IMAGES_URL } from "$env/static/public";
    import { Splide, SplideSlide } from "@splidejs/svelte-splide";
    import "@splidejs/svelte-splide/css";
    import { getContext } from "svelte";

    const { list, top = false } = $props();
    const lang = getContext("lang");
    const dir = lang === "EN" ? "ltr" : lang === "AR" ? "rtl" : "ltr";
</script>

<Splide
    options={{
        autoplay: true,
        arrows: list.length > 1,
        drag: list.length > 1,
        type: list.length > 1 ? "loop" : undefined,
        perMove: 1,
        perPage: 1,
        pagination: list.length > 1,
        waitForTransition: true,
        direction: dir,
    }}
>
    {#each list as item (item.redirectUrl)}
        <SplideSlide>
            <a
                href={item.redirectUrl}
                class={item.redirectUrl
                    ? "cursor-pointer"
                    : "pointer-events-none cursor-default"}
            >
                <img
                    class={`${top ? "h-[11vh] max-h-[85px]" : "h-[40vh] max-h-[280px]"} w-full object-cover`}
                    src={`${PUBLIC_IMAGES_URL}${item.image}`}
                    alt="slider"
                />
            </a>
        </SplideSlide>
    {/each}
</Splide>
