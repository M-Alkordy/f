<script lang="ts">
    import logo from "$lib/assets/images/Logo.png";

    let { data } = $props();
</script>

<div class="m-4 flex flex-col items-center px-4">
    <img
        src={logo}
        alt="Logo"
        class="my-4 hidden max-w-[23%] p-4 xl:inline-block"
    />
    <div class="relative w-[90%] rounded-[10px] bg-white p-8">
        <span
            class="absolute -top-0.5 -right-0.5 -bottom-0.5 -left-0.5 -z-10 rounded-xl bg-linear-[90deg,#bf6179,#e77f85]"
        ></span>
        {@html data.content.description}
    </div>
</div>
