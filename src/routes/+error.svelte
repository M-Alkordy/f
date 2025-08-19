<script>
    import logo from "$lib/assets/images/Logo.png";
    import { getLocaleString } from "$lib/locals";

    const { data } = $props();
</script>

<div class="m-4 flex flex-col items-center gap-8 p-4">
    <img src={logo} alt="logo" />
    <p class="text-center text-2xl font-normal sm:text-4xl">
        {getLocaleString(data.lang, "errPageHeadline")}
    </p>
    <a
        href="/"
        class="rounded bg-[#e77f85] px-8 py-4 text-sm font-semibold text-white uppercase sm:text-base"
    >
        {getLocaleString(data.lang, "errPageButton")}
    </a>
</div>
